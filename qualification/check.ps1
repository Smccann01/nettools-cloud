param([string]$Assets, [string]$Catalog)
$ErrorActionPreference = 'Stop'
$c = Get-Content -Raw -LiteralPath $Catalog | ConvertFrom-Json -AsHashtable
$signTool = Get-ChildItem "${env:ProgramFiles(x86)}\Windows Kits\10\bin\*\x64\signtool.exe" | Sort-Object { [version]$_.Directory.Parent.Name } -Descending | Select-Object -First 1
if (-not $signTool) { throw "Windows SDK SignTool unavailable" }
function Confirm-Hash([string]$Path, [string]$Expected) {
    if ((Get-FileHash -Algorithm SHA256 -LiteralPath $Path).Hash -ne $Expected) { throw "SHA256 mismatch for $Path" }
}
function Confirm-Signature([string]$Path) {
    & $signTool.FullName verify /pa /all /tw $Path
    if ($LASTEXITCODE -ne 0) { throw "Windows trust verification failed on $Path" }
    $sig = Get-AuthenticodeSignature -LiteralPath $Path
    if ($sig.Status -ne 'Valid' -or -not $sig.TimeStamperCertificate) { throw "Invalid signature or missing timestamp: $Path" }
    $cn = $sig.SignerCertificate.GetNameInfo('SimpleName', $false)
    $oids = @(($sig.SignerCertificate.Extensions | Where-Object {$_.Oid.Value -eq '2.5.29.37'}).EnhancedKeyUsages | ForEach-Object Value)
    if ($cn -cne 'Steven McCann' -or '1.3.6.1.4.1.311.97.203308105.525681313.327436540.966935475' -notin $oids) { throw "Unexpected publisher: $Path" }
}
function Invoke-Msi([string]$Operation, [string]$Package) {
    $log = Join-Path $env:RUNNER_TEMP ([guid]::NewGuid().ToString()+'.log')
    $p = Start-Process -Wait -PassThru -FilePath msiexec.exe -ArgumentList @($Operation,("`"$Package`""),'/qn','/norestart','/l*v',("`"$log`""))
    if ($p.ExitCode -notin @(0,3010)) {
        Get-Content $log | Select-String -Pattern 'return value 3|error [0-9]+|product: ' -Context 3 | Select-Object -Last 18
        throw "Windows Installer exited $($p.ExitCode)"
    }
}
function Confirm-Installed($row) {
    foreach ($name in $row.files.Keys) {
        $path = Join-Path (Join-Path $env:ProgramFiles $row.directory) $name
        Confirm-Hash $path $row.files[$name]
        Confirm-Signature $path
    }
}
foreach ($a in $c.portable) {
    $f = Join-Path $Assets $a.file
    Confirm-Hash $f $a.sha256
    if ($a.file.EndsWith('.zip')) {
        $dir = Join-Path $env:RUNNER_TEMP 'portable-echo'
        Expand-Archive -LiteralPath $f -DestinationPath $dir
        foreach ($name in $c.echoFiles.Keys) {
            $exe=Join-Path $dir $name
            Confirm-Hash $exe $c.echoFiles[$name]
            Confirm-Signature $exe
        }
    } else { Confirm-Signature $f }
}
foreach ($a in $c.installers) {
    $prior = Join-Path $Assets $a.prior
    $current = Join-Path $Assets $a.file
    Confirm-Hash $current $a.sha256
    Confirm-Signature $current
    Invoke-WebRequest -Uri $a.priorUrl -OutFile $prior
    Confirm-Hash $prior $a.priorSha256
    Confirm-Signature $prior
    Invoke-Msi '/i' $prior
    Invoke-Msi '/i' $current
    Confirm-Installed $a
    Invoke-Msi '/x' $current
    Invoke-Msi '/i' $current
    Confirm-Installed $a
    Invoke-Msi '/x' $current
    foreach ($name in $a.files.Keys) {
        if (Test-Path (Join-Path (Join-Path $env:ProgramFiles $a.directory) $name)) { throw "Uninstall left program $name" }
    }
    Write-Output "PASS upgrade, clean install, installed signatures and uninstall: $($a.name)"
}
