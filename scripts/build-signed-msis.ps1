param(
    [string]$Version = "1.0.0",
    [string]$WixPath = "C:\Users\r2d2\Desktop\WireTuna\.tools\wix.exe",
    [string]$ArtifactSigningDlibPath = "C:\Users\r2d2\Desktop\WireTuna\.tools\artifact-signing-client\Microsoft.ArtifactSigning.Client\bin\x64\Azure.CodeSigning.Dlib.dll",
    [string]$SignToolPath = "C:\Program Files (x86)\Windows Kits\10\bin\10.0.26100.0\x64\signtool.exe",
    [string]$TimestampUrl = "http://timestamp.acs.microsoft.com"
)

$ErrorActionPreference = "Stop"

$root = Resolve-Path -LiteralPath (Join-Path $PSScriptRoot "..")
$installerRoot = Join-Path $root "protected\installers"
$artifactRoot = Join-Path $root "artifacts\msi"
$stageRoot = Join-Path $artifactRoot "stage"
$metadataRoot = Join-Path $artifactRoot "metadata"

$products = @(
    @{
        Id = "conversion-calculator"
        Name = "Conversion Calculator"
        Exe = "conversion-calculator-win.exe"
        Msi = "ConversionCalculator-$Version-x64.msi"
        UpgradeCode = "B4B9926D-C8D1-4690-9297-7A74A2535701"
    },
    @{
        Id = "netview"
        Name = "NetView"
        Exe = "netview.exe"
        Msi = "NetView-$Version-x64.msi"
        UpgradeCode = "5E555626-B8DC-43E7-A2DF-AE49BFE8F9C5"
    },
    @{
        Id = "neteye"
        Name = "NetEye"
        Exe = "neteye.exe"
        Msi = "NetEye-$Version-x64.msi"
        UpgradeCode = "8E56F974-E3EA-4CA6-95D8-C6B30919E98B"
    },
    @{
        Id = "ironclad-vault"
        Name = "IronClad Vault"
        Exe = "ironclad-vault-megakey-enterprise.exe"
        Msi = "IronCladVault-$Version-x64.msi"
        UpgradeCode = "268B1C93-3725-4E21-9B47-D7CFE17B4F8E"
    },
    @{
        Id = "netp2p-chat"
        Name = "NetP2P Chat"
        Exe = "netp2p.exe"
        Msi = "NetP2PChat-$Version-x64.msi"
        UpgradeCode = "0D41D382-F7C1-48DC-ACB3-C5A66311287E"
    }
)

function Assert-Path {
    param(
        [string]$Path,
        [string]$Label
    )

    if (-not (Test-Path -LiteralPath $Path)) {
        throw "$Label was not found at $Path."
    }

    return (Resolve-Path -LiteralPath $Path).Path
}

function ConvertTo-WixId {
    param([string]$Value)

    $id = [Regex]::Replace($Value, "[^A-Za-z0-9_]", "_")
    if ($id -notmatch "^[A-Za-z_]") {
        $id = "_" + $id
    }

    return $id
}

function ConvertTo-XmlAttribute {
    param([string]$Value)

    return [System.Security.SecurityElement]::Escape($Value)
}

function New-SigningMetadata {
    param(
        [string]$Path,
        [string]$CorrelationId
    )

    $metadata = [ordered]@{
        Endpoint = "https://eus.codesigning.azure.net"
        CodeSigningAccountName = "Revelation"
        CertificateProfileName = "SMcCann"
        CorrelationId = $CorrelationId
        ExcludeCredentials = @(
            "ManagedIdentityCredential",
            "WorkloadIdentityCredential",
            "SharedTokenCacheCredential",
            "VisualStudioCredential",
            "VisualStudioCodeCredential",
            "AzureCliCredential",
            "AzurePowerShellCredential",
            "AzureDeveloperCliCredential"
        )
    }

    $utf8NoBom = [System.Text.UTF8Encoding]::new($false)
    [System.IO.File]::WriteAllText($Path, ($metadata | ConvertTo-Json -Depth 4), $utf8NoBom)
}

$wix = Assert-Path -Path $WixPath -Label "wix.exe"
$dlib = Assert-Path -Path $ArtifactSigningDlibPath -Label "Azure Code Signing dlib"
$signtool = Assert-Path -Path $SignToolPath -Label "signtool.exe"

New-Item -ItemType Directory -Path $artifactRoot, $stageRoot, $metadataRoot -Force | Out-Null

foreach ($product in $products) {
    $sourceExe = Assert-Path -Path (Join-Path $installerRoot $product.Exe) -Label "$($product.Name) installer"
    $safeId = ConvertTo-WixId $product.Id
    $stageDir = Join-Path $stageRoot $product.Id
    $wxsPath = Join-Path $artifactRoot "$($product.Id).wxs"
    $msiPath = Join-Path $artifactRoot $product.Msi
    $metadataPath = Join-Path $metadataRoot "$($product.Id).metadata.json"
    $stagedExe = Join-Path $stageDir $product.Exe

    Remove-Item -LiteralPath $stageDir -Recurse -Force -ErrorAction SilentlyContinue
    New-Item -ItemType Directory -Path $stageDir -Force | Out-Null
    Copy-Item -LiteralPath $sourceExe -Destination $stagedExe -Force

    $productName = ConvertTo-XmlAttribute $product.Name
    $installFolderName = ConvertTo-XmlAttribute $product.Name
    $exeName = ConvertTo-XmlAttribute $product.Exe
    $exeSource = ConvertTo-XmlAttribute $stagedExe
    $shortcutName = ConvertTo-XmlAttribute $product.Name
    $registryKey = "Software\NetTools Cloud\$($product.Id)"

    $wxs = @"
<?xml version="1.0" encoding="utf-8"?>
<Wix xmlns="http://wixtoolset.org/schemas/v4/wxs">
  <Package Name="$productName" Manufacturer="NetTools Cloud" Version="$Version" UpgradeCode="$($product.UpgradeCode)" Scope="perMachine">
    <MajorUpgrade DowngradeErrorMessage="A newer version of $productName is already installed." />
    <MediaTemplate EmbedCab="yes" />
    <StandardDirectory Id="ProgramFiles64Folder">
      <Directory Id="CompanyFolder" Name="NetTools Cloud">
        <Directory Id="INSTALLFOLDER" Name="$installFolderName" />
      </Directory>
    </StandardDirectory>
    <StandardDirectory Id="ProgramMenuFolder">
      <Directory Id="ProgramMenuCompanyFolder" Name="NetTools Cloud" />
    </StandardDirectory>
    <Feature Id="MainFeature" Title="$productName" Level="1">
      <ComponentRef Id="AppFileComponent" />
      <ComponentRef Id="ShortcutComponent" />
    </Feature>
  </Package>

  <Fragment>
    <DirectoryRef Id="INSTALLFOLDER">
      <Component Id="AppFileComponent" Guid="*">
        <File Id="AppExe" Name="$exeName" Source="$exeSource" KeyPath="yes" />
      </Component>
    </DirectoryRef>
  </Fragment>

  <Fragment>
    <DirectoryRef Id="ProgramMenuCompanyFolder">
      <Component Id="ShortcutComponent" Guid="*">
        <Shortcut Id="StartMenuShortcut_$safeId" Name="$shortcutName" Target="[INSTALLFOLDER]$exeName" WorkingDirectory="INSTALLFOLDER" />
        <RegistryValue Root="HKLM" Key="$registryKey" Name="Installed" Type="integer" Value="1" KeyPath="yes" />
        <RemoveFolder Id="RemoveProgramMenuCompanyFolder_$safeId" Directory="ProgramMenuCompanyFolder" On="uninstall" />
      </Component>
    </DirectoryRef>
  </Fragment>
</Wix>
"@

    Set-Content -LiteralPath $wxsPath -Value $wxs -Encoding UTF8
    Remove-Item -LiteralPath $msiPath -Force -ErrorAction SilentlyContinue

    Write-Host "Building $($product.Name) MSI..."
    & $wix build $wxsPath -arch x64 -out $msiPath
    if ($LASTEXITCODE -ne 0) {
        throw "WiX build failed for $($product.Name)."
    }

    New-SigningMetadata -Path $metadataPath -CorrelationId "NetTools-$($product.Id)-$Version"

    Write-Host "Signing $($product.Name) MSI..."
    & $signtool sign /v /debug /fd SHA256 /tr $TimestampUrl /td SHA256 /dlib $dlib /dmdf $metadataPath /d $product.Name /du "https://nettools.cloud" $msiPath
    if ($LASTEXITCODE -ne 0) {
        throw "Signing failed for $($product.Name)."
    }

    $signature = Get-AuthenticodeSignature -LiteralPath $msiPath
    if ($signature.Status -ne "Valid") {
        throw "Signature validation failed for $msiPath. Status: $($signature.Status)"
    }

    Copy-Item -LiteralPath $msiPath -Destination (Join-Path $installerRoot $product.Msi) -Force
    Write-Host "Ready: $msiPath ($($signature.Status))"
}

Write-Host "Signed MSI build complete."
