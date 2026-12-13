# Release acceptance on an explicitly disposable GitHub-hosted or lab VM.
[CmdletBinding()]
param(
    [Parameter(Mandatory)][string]$Exe,
    [Parameter(Mandatory)][ValidateSet('workstation', 'server')][string]$Product,
    [Parameter(Mandatory)][ValidateSet('Arm64', 'X64')][string]$Architecture,
    [string]$ExpectedRevision = $env:GITHUB_SHA,
    [switch]$Signed
)
$ErrorActionPreference = 'Stop'
$PSNativeCommandUseErrorActionPreference = $false
if (!$IsWindows -or $env:IRFW_DISPOSABLE_WINDOWS -ne '1') { throw 'Requires a designated disposable Windows VM' }
$os = Get-CimInstance Win32_OperatingSystem
if ($Product -eq 'workstation') {
    if ($os.ProductType -ne 1 -or [int]$os.BuildNumber -lt 22000) { throw 'Expected Windows 11' }
} elseif ($os.ProductType -notin 2, 3 -or [int]$os.BuildNumber -lt 20348) {
    throw 'Expected Windows Server 2022 or newer'
}
if ([Runtime.InteropServices.RuntimeInformation]::OSArchitecture.ToString() -ne $Architecture) {
    throw "Unexpected native OS architecture (expected $Architecture)"
}
$exe = (Resolve-Path -LiteralPath $Exe).ProviderPath
$ver = (Get-Content -Raw -LiteralPath internal/cli/VERSION).Trim()
$signature = Get-AuthenticodeSignature -LiteralPath $exe
if ($Signed) {
    $pin = $env:ANTISPLOIT_SIGNER_SHA1
    if ($pin -notmatch '^[a-fA-F0-9]{40}$' -or $signature.Status -ne 'Valid' -or
        -not $signature.TimeStamperCertificate -or $signature.SignerCertificate.Thumbprint -ne $pin) {
        throw 'Expected a timestamped, Windows-trusted signature from the enrolled release signer'
    }
} elseif ($signature.Status -ne 'NotSigned') {
    throw "Expected the unsigned preview candidate, found $($signature.Status)"
}
$vi = [Diagnostics.FileVersionInfo]::GetVersionInfo($exe)
if ($vi.ProductName -ne 'AntiSploit' -or $vi.FileDescription -ne 'AntiSploit Incident Response Framework' -or
    $vi.ProductVersion -ne $ver -or $vi.FileVersion -ne $ver -or $vi.OriginalFilename -ne 'irfw.exe' -or $vi.CompanyName -ne 'AntiSploit') {
    throw 'Packaged executable has unexpected version resources'
}

# Inspect resource IDs as data. Loading an executable into the OS loader with
# LOAD_LIBRARY_AS_DATAFILE does not execute its entry point.
Add-Type -TypeDefinition @'
using System;
using System.Runtime.InteropServices;
public static class AntiSploitResources {
    [DllImport("kernel32", CharSet=CharSet.Unicode, SetLastError=true)]
    public static extern IntPtr LoadLibraryEx(string path, IntPtr file, uint flags);
    [DllImport("kernel32", EntryPoint="FindResourceW", SetLastError=true)]
    public static extern IntPtr FindResource(IntPtr module, IntPtr name, IntPtr type);
    [DllImport("kernel32")] public static extern IntPtr LoadResource(IntPtr module, IntPtr resource);
    [DllImport("kernel32")] public static extern IntPtr LockResource(IntPtr handle);
    [DllImport("kernel32")] public static extern uint SizeofResource(IntPtr module, IntPtr resource);
    [DllImport("kernel32")] public static extern bool FreeLibrary(IntPtr module);
}
'@
$module = [AntiSploitResources]::LoadLibraryEx($exe, [IntPtr]::Zero, 2)
if ($module -eq [IntPtr]::Zero) { throw 'Cannot open PE resource data' }
try {
    if ([AntiSploitResources]::FindResource($module, [IntPtr]1, [IntPtr]14) -eq [IntPtr]::Zero) { throw 'Missing application icon group' }
    $resource = [AntiSploitResources]::FindResource($module, [IntPtr]1, [IntPtr]24)
    if ($resource -eq [IntPtr]::Zero) { throw 'Missing embedded application manifest' }
    $size = [AntiSploitResources]::SizeofResource($module, $resource)
    $ptr = [AntiSploitResources]::LockResource([AntiSploitResources]::LoadResource($module, $resource))
    if ($ptr -eq [IntPtr]::Zero -or !$size -or $size -gt 65536) { throw 'Invalid application manifest' }
    $bytes = [byte[]]::new($size)
    [Runtime.InteropServices.Marshal]::Copy($ptr, $bytes, 0, $size)
    $xml = [xml][Text.Encoding]::UTF8.GetString($bytes)
    $levels = $xml.SelectNodes("//*[local-name()='requestedExecutionLevel']")
    if ($levels.Count -ne 1 -or $levels[0].level -cne 'asInvoker' -or $levels[0].uiAccess -cne 'false') {
        throw 'Application manifest does not request as-invoker execution'
    }
} finally { [AntiSploitResources]::FreeLibrary($module) | Out-Null }

$info = & $exe build-info --format json | ConvertFrom-Json
if ($LASTEXITCODE -ne 0 -or $info.version -ne $ver -or $info.arch -ne 'amd64' -or $info.os -ne 'windows' -or
    $info.modified -or ($ExpectedRevision -and $info.revision -ne $ExpectedRevision)) {
    throw 'Unexpected packaged release identity'
}
$expected = @('block-peer','disable-interface','disconnect-rdp-session','enable-interface','sign-out-rdp-session','unblock-peer')
if (Compare-Object $expected @($info.native_response.PSObject.Properties.Name)) { throw 'Missing or unexpected native gates' }
foreach ($name in $expected) {
    $gate = $info.native_response.$name
    if ($gate -isnot [bool] -or $gate) { throw "Unexpected capability on this portable binary: $name" }
}
foreach ($name in @('disable-interface','enable-interface','disconnect-rdp-session','sign-out-rdp-session')) {
    $targets = & $exe respond targets $name --format json | ConvertFrom-Json
    if ($LASTEXITCODE -ne 0) { throw "Inventory failure: $name" }
    if ($name -like '*interface' -and !$targets) { throw 'Expected VM adapter inventory' }
    foreach ($target in $targets) {
        if (!$target.blocked) { throw "Portable $name exposed an actionable target" }
    }
}
Write-Host "$($os.Caption) $($os.BuildNumber) $Architecture verified gated x64 executable $((Get-FileHash -LiteralPath $exe).Hash)"
