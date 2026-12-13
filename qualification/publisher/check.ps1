$ErrorActionPreference='Stop'
$work=Join-Path $env:RUNNER_TEMP 'publisher-check'
New-Item $work -ItemType Directory | Out-Null
try {
    Expand-Archive -LiteralPath (Join-Path $PSScriptRoot tools.zip) -DestinationPath $work
    foreach ($script in (Get-ChildItem $work -Filter '*.ps1')) {
        $sig=Get-AuthenticodeSignature -LiteralPath $script.FullName
        $uses=@(($sig.SignerCertificate.Extensions | Where-Object {$_.Oid.Value -eq '2.5.29.37'}).EnhancedKeyUsages | ForEach-Object Value)
        if ($sig.Status -ne 'Valid' -or !$sig.TimeStamperCertificate -or $sig.SignerCertificate.GetNameInfo('SimpleName',$false) -cne 'Steven McCann' -or '1.3.6.1.4.1.311.97.203308105.525681313.327436540.966935475' -notin $uses) {throw "Publisher check failed for $($script.Name): $($sig.Status)"}
        $broken=Join-Path $work ('altered-'+$script.Name)
        Copy-Item $script.FullName $broken
        Add-Content -LiteralPath $broken -Value '# changed'
        if ((Get-AuthenticodeSignature $broken).Status -eq 'Valid') {throw 'Modified script retained validity'}
        Write-Host "PASS valid signed and timestamped script, tamper detection: $($script.Name)"
    }
    $os=Get-CimInstance Win32_OperatingSystem
    if($os.ProductType -eq 1) { $collector='Read-Baseline.ps1' } else { $collector='Get-ServerBaseline.ps1' }
    $out=Join-Path $work baseline.json
    & (Join-Path $work $collector) -OutputPath $out | Out-Null
    $null=Get-Content $out -Raw | ConvertFrom-Json
    $original=(Get-FileHash $out).Hash
    $refused=$false
    try { & (Join-Path $work $collector) -OutputPath $out | Out-Null } catch { $refused=$true }
    if (!$refused -or (Get-FileHash $out).Hash -ne $original) { throw 'Baseline overwrote evidence' }
    & (Join-Path $work inspect-windows.ps1) *> (Join-Path $work inventory.txt)
    $ev=Join-Path $work case
    & (Join-Path $work collect-windows-evidence.ps1) -OutputPath $ev | Out-Null
    $rows=@(Import-Csv (Join-Path $ev EvidenceHashes.csv))
    if ($rows.Count -lt 3) {throw 'Missing evidence artifacts'}
    foreach($r in $rows) {if((Get-FileHash -LiteralPath $r.Path).Hash -ne $r.Hash) {throw 'Evidence hash mismatch'}}
    Write-Host "PASS IR-101 artifact hashes, inventory and protected baseline output: $collector"
    $prefix='https://github.com/Smccann01/AntiSploit/releases/download/v0.12.0-preview.7-signed.1/'
    $name='AntiSploit-0.12.0-preview.7-windows-x64.zip'
    foreach ($f in @($name,'release-manifest.json','release-manifest.json.p7s')) {Invoke-WebRequest ($prefix+$f) -OutFile (Join-Path $work $f)}
    $install=Join-Path $work installed
    $zip=Join-Path $work $name
    Expand-Archive -LiteralPath $zip -DestinationPath $install
    $verify=Join-Path $work Verify-SentinelInstallation.ps1
    $argsVerify=@('-NoProfile','-NonInteractive','-File',$verify,'-Manifest',(Join-Path $work release-manifest.json),'-WindowsArchive',$zip,'-InstallDirectory',$install,'-Json')
    $clean= & pwsh @argsVerify | ConvertFrom-Json
    if ($LASTEXITCODE -ne 0 -or !$clean.complete -or $clean.files.Count -ne 18 -or @($clean.files|Where-Object status -ne 'match').Count) {throw "Unexpected clean report ($($clean.files.Count) files)"}
    Set-Content (Join-Path $install 'Quick Start.txt') 'different'
    Remove-Item -LiteralPath (Join-Path $install 'Guard.txt')
    $lock=[IO.File]::Open((Join-Path $install 'Login watch.txt'),'Open','Read','None')
    try { $mixed= & pwsh @argsVerify | ConvertFrom-Json; $code=$LASTEXITCODE } finally {$lock.Dispose()}
    if ($code -ne 2 -or $mixed.complete -or ($mixed.files|Where-Object file -eq 'Quick Start.txt').status -ne 'changed' -or ($mixed.files|Where-Object file -eq 'Guard.txt').status -ne 'missing' -or ($mixed.files|Where-Object file -eq 'Login watch.txt').status -ne 'unavailable') { throw ('Mixed installation results: '+($mixed.files|ConvertTo-Json -Compress)) }
    Add-Content (Join-Path $work release-manifest.json) ' '
    & pwsh @argsVerify *> (Join-Path $work rejected.txt)
    if ($LASTEXITCODE -eq 0 -or $LASTEXITCODE -eq 2) {throw 'Untrusted manifest reached installation comparison'}
    Write-Host 'PASS original release, changed, missing, unreadable, and invalid publisher manifest'
} finally { Remove-Item -LiteralPath $work -Recurse -Force }

# The final child deliberately rejects a modified manifest. All assertions above passed.
exit 0
