# PowerShell 7 on Windows. The identity pins are enrolled from Microsoft's certificate profile.
[CmdletBinding()]
param(
    [Parameter(Mandatory)][string]$Manifest,
    [Parameter(Mandatory)][string]$WindowsArchive
)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Security.Cryptography.Pkcs
Add-Type -AssemblyName System.IO.Compression.FileSystem
$rootHash = '5367F20C7ADE0E2BCA790915056D086B720C33C1FA2A2661ACF787E3292E1270'
$profile = '1.3.6.1.4.1.311.97.203308105.525681313.327436540.966935475'
function Assert-Identity($Cert) {
    $cn = $Cert.GetNameInfo('SimpleName',$false)
    $uses = @(($Cert.Extensions | Where-Object { $_.Oid.Value -eq '2.5.29.37' }).EnhancedKeyUsages | ForEach-Object Value)
    if ($cn -cne 'Steven McCann' -or $profile -notin $uses -or '1.3.6.1.4.1.311.97.1.0' -notin $uses) {
        throw "Unexpected publisher or Artifact Signing profile."
    }
}
function Assert-Chain($Cert, $Extra, [datetime]$Time, [string]$Usage) {
    $chain = [Security.Cryptography.X509Certificates.X509Chain]::new()
    try {
        $chain.ChainPolicy.VerificationTime = $Time
        $chain.ChainPolicy.RevocationMode = 'Online'
        $chain.ChainPolicy.RevocationFlag = 'ExcludeRoot'
        $chain.ChainPolicy.ExtraStore.AddRange($Extra)
        $null = $chain.ChainPolicy.ApplicationPolicy.Add([Security.Cryptography.Oid]::new($Usage))
        if (-not $chain.Build($Cert)) { throw "Windows rejected certificate trust or revocation at the verified timestamp." }
        if ($chain.ChainElements[-1].Certificate.GetCertHashString([Security.Cryptography.HashAlgorithmName]::SHA256) -ne $rootHash) {
            throw "Unexpected root in the certificate chain."
        }
    } finally { $chain.Dispose() }
}
$path = (Resolve-Path -LiteralPath $Manifest).ProviderPath
$archive = (Resolve-Path -LiteralPath $WindowsArchive).ProviderPath
[byte[]]$contents = [IO.File]::ReadAllBytes($path)
$cms = [Security.Cryptography.Pkcs.SignedCms]::new([Security.Cryptography.Pkcs.ContentInfo]::new($contents), $true)
$cms.Decode([IO.File]::ReadAllBytes($path+'.p7s'))
if (-not $cms.Detached -or $cms.SignerInfos.Count -ne 1) { throw 'Expected one detached release signature.' }
$info = $cms.SignerInfos[0]
if ($info.DigestAlgorithm.Value -ne '2.16.840.1.101.3.4.2.1') { throw 'Unexpected signing digest.' }
$cms.CheckSignature($true)
Assert-Identity $info.Certificate
$attributes = @($info.UnsignedAttributes | Where-Object { $_.Oid.Value -eq '1.2.840.113549.1.9.16.2.14' })
if ($attributes.Count -ne 1 -or $attributes[0].Values.Count -ne 1) { throw 'Expected one RFC 3161 timestamp.' }
[byte[]]$encoded = $attributes[0].Values[0].RawData
$token = $null; $used = 0
if (-not [Security.Cryptography.Pkcs.Rfc3161TimestampToken]::TryDecode([ReadOnlyMemory[byte]]::new($encoded),[ref]$token,[ref]$used) -or $used -ne $encoded.Length) {
    throw 'Invalid timestamp token.'
}
$tsa = $null
if (-not $token.VerifySignatureForSignerInfo($info,[ref]$tsa,$token.AsSignedCms().Certificates)) { throw 'Timestamp does not cover the manifest signature.' }
$time = $token.TokenInfo.Timestamp.UtcDateTime
Assert-Chain $tsa $token.AsSignedCms().Certificates $time '1.3.6.1.5.5.7.3.8'
Assert-Chain $info.Certificate $cms.Certificates $time '1.3.6.1.5.5.7.3.3'
$release = [Text.Encoding]::UTF8.GetString($contents) | ConvertFrom-Json -AsHashtable
$name = [IO.Path]::GetFileName($archive)
if ($name -cne "AntiSploit-$($release.version)-windows-x64.zip" -or (Get-FileHash -LiteralPath $archive -Algorithm SHA256).Hash -ne $release.artifacts[$name]) {
    throw 'The Windows archive differs from the signed manifest.'
}
$work = [IO.Directory]::CreateTempSubdirectory('Sentinel-verify-')
$zip = $null
try {
    $zip = [IO.Compression.ZipFile]::OpenRead($archive)
    $entries = @($zip.Entries | Where-Object { $_.FullName -ceq 'irfw.exe' })
    if ($entries.Count -ne 1 -or $entries[0].Length -gt 64MB) { throw 'Unexpected executable in ZIP.' }
    $exe = Join-Path $work.FullName 'irfw.exe'
    [IO.Compression.ZipFileExtensions]::ExtractToFile($entries[0], $exe)
    if ((Get-FileHash -LiteralPath $exe -Algorithm SHA256).Hash -ne $release.artifacts['irfw.exe']) { throw 'Executable digest mismatch.' }
    $auth = Get-AuthenticodeSignature -LiteralPath $exe
    if ($auth.Status -ne 'Valid' -or -not $auth.TimeStamperCertificate) { throw 'Executable signature or timestamp failed Windows verification.' }
    Assert-Identity $auth.SignerCertificate
} finally {
    if ($zip) { $zip.Dispose() }
    $work.Delete($true)
}
Write-Output "Verified $name with the Steven McCann publisher profile. Manifest timestamp: $($time.ToString('u'))"
