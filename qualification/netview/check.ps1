$ErrorActionPreference='Stop'
$root=$PSScriptRoot
$msi=Join-Path $root NetView-1.0.2-x64.msi
$before=Join-Path $env:RUNNER_TEMP NetView-1.0.1-x64.msi
$oldURL='https://nettools.cloud/downloads/microsoft-store/netview/1.0.1/x64/NetView-1.0.1-x64.msi'
Invoke-WebRequest -UseBasicParsing $oldURL -OutFile $before
if ((Get-FileHash $before).Hash -ne '093c225ec6f782804abc7da6876df018c73beade2c8585f208202aee62f2e0e7') { throw 'Historical installer changed' }
$install=Join-Path $env:ProgramFiles 'NetTools Cloud\NetView'
$legacy=Join-Path $install NetView.exe
$exe=Join-Path $install 'bin\NetView.exe'
$manual=Join-Path $install 'NetView-Manual.pdf'
function Install-Msi([string]$Action,[string]$Target) {
    $proc=Start-Process msiexec.exe -ArgumentList "$Action `"$Target`" /qn /norestart" -PassThru -Wait
    if ($proc.ExitCode -ne 0) { throw "msiexec $Action returned $($proc.ExitCode)" }
}
function Confirm-SignedFile([string]$File,[string]$Expected) {
    $sig=Get-AuthenticodeSignature -LiteralPath $File
    if ($sig.Status -ne 'Valid' -or !$sig.TimeStamperCertificate -or $sig.SignerCertificate.GetNameInfo('SimpleName',$false) -cne 'Steven McCann' -or (Get-FileHash $File).Hash -ne $Expected) { throw "File identity mismatch: $File" }
}
$receipt=Get-Content (Join-Path $root manifest-checks.json) -Raw|ConvertFrom-Json
Confirm-SignedFile $msi $receipt.msi
Install-Msi '/i' $before
$old=Join-Path $env:RUNNER_TEMP old-launcher.exe
Copy-Item -LiteralPath $legacy -Destination $old
# Exercise major upgrade and clean installation without starting packet capture.
foreach ($cycle in @('upgrade','clean')) {
    Install-Msi '/i' $msi
    if (Test-Path $legacy) {throw "Legacy extractor remains after upgrade"}
    Confirm-SignedFile $exe $receipt.application
    if ((Get-FileHash $manual).Hash -ne $receipt.manual) { throw 'Offline manual differs' }
    $arp=Get-ItemProperty 'HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\{9C5FBBFB-14DB-44F4-A6AA-7CA0436FAEEB}'
    if ($arp.DisplayVersion -ne '1.0.2' -or $arp.DisplayName -ne 'NetView' -or $arp.Publisher -ne 'NetTools Cloud') { throw 'Unexpected Windows Installer identity' }
    if (Test-Path 'HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\{2FB7A687-A1DE-440D-B4AC-55359AD015E8}') { throw 'Old product registration remains' }
    if ($cycle -eq 'upgrade') {
        $xml=Join-Path $root NetView-AppLocker.xml
        & (Join-Path $root New-NetViewApproval.ps1) -Application $exe -OutputXml $xml
        $published = Join-Path $env:RUNNER_TEMP 'NetView-published-AppLocker.xml'
        Invoke-WebRequest -UseBasicParsing 'https://nettools.cloud/enterprise/netview/1.0.2/NetView-AppLocker.xml' -OutFile $published
        if ((Get-FileHash -LiteralPath $published).Hash -ne '5f15685fc48cbe54b9e86c75571f5a1a49593516d2bbafacb48c2d154af1b272') { throw 'Published AppLocker XML differs from the release sample' }
        $user = [Security.Principal.WindowsIdentity]::GetCurrent().Name
        foreach ($policy in @($xml, $published)) {
            foreach ($sample in @($exe, $old, "$env:SystemRoot\System32\notepad.exe")) {
                $decision = Test-AppLockerPolicy -XmlPolicy $policy -Path $sample -User $user
                if (($decision.PolicyDecision -eq 'Allowed') -ne ($sample -eq $exe)) { throw "Unexpected decision for $sample from $policy" }
            }
        }
        Write-Host 'PASS native AppLocker simulation: accepts NetView and excludes the generic signed launcher and unrelated Windows software'
    }
    Install-Msi '/x' $msi
    if ((Test-Path $exe) -or (Test-Path $manual)) {throw 'Files remain after uninstall'}
    Write-Host "PASS $cycle install, signed application, offline manual, matching ARP record and uninstall"
}
