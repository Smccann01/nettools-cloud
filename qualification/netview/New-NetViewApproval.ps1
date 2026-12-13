#Requires -Version 5.1
[CmdletBinding()]
param([Parameter(Mandatory)][string]$Application, [Parameter(Mandatory)][string]$OutputXml)
$ErrorActionPreference = 'Stop'
$path = (Resolve-Path -LiteralPath $Application).ProviderPath
$expected = 'af5704db4107fcd10c6b7efb28ca9f49554c754168c2705f8ab6b3f5ae3170ea'
if ((Get-FileHash -LiteralPath $path -Algorithm SHA256).Hash -ne $expected) { throw 'Select the original signed NetView 1.0.2 application.' }
$sig = Get-AuthenticodeSignature -LiteralPath $path
if ($sig.Status -ne 'Valid' -or !$sig.TimeStamperCertificate -or $sig.SignerCertificate.GetNameInfo('SimpleName',$false) -cne 'Steven McCann') { throw 'Windows publisher verification failed.' }
$version = [Diagnostics.FileVersionInfo]::GetVersionInfo($path)
if ($version.OriginalFilename -ine 'NetView.exe' -or $version.ProductName -cne 'NetView' -or $version.FileVersion -ne '1.0.2.0') { throw 'NetView file identity mismatch.' }
$identity = Get-AppLockerFileInformation -Path $path
[xml]$policy = New-AppLockerPolicy -FileInformation $identity -RuleType Publisher -User Everyone -Xml
$collection = $policy.SelectSingleNode('/AppLockerPolicy/RuleCollection[@Type="Exe"]')
$rules = @($collection.SelectNodes('FilePublisherRule'))
if ($rules.Count -ne 1) { throw 'Expected a single executable publisher rule.' }
foreach ($other in @($policy.AppLockerPolicy.RuleCollection)) {
    if ($other.Type -ne 'Exe') { $null = $policy.DocumentElement.RemoveChild($other) }
}
$condition = $rules[0].SelectSingleNode('Conditions/FilePublisherCondition')
if (!$condition -or $condition.PublisherName -eq '*' -or $condition.PublisherName -notmatch 'Steven McCann') { throw 'Unexpected publisher condition.' }
$rules[0].SetAttribute('Name','NetView native application 1.0.2 or later')
$condition.SetAttribute('ProductName', $version.ProductName.ToUpperInvariant())
$condition.SetAttribute('BinaryName', $version.OriginalFilename.ToUpperInvariant())
$condition.BinaryVersionRange.SetAttribute('LowSection','1.0.2.0')
$condition.BinaryVersionRange.SetAttribute('HighSection','*')
$collection.SetAttribute('EnforcementMode','AuditOnly')
$destination = [IO.Path]::GetFullPath($OutputXml)
$file = [IO.File]::Open($destination,'CreateNew','Write','None')
try { $policy.Save($file) } finally { $file.Dispose() }
Write-Output "Created reviewable AppLocker XML at $destination"
