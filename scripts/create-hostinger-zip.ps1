param(
  [string]$OutputDirectory = "deploy"
)

$ErrorActionPreference = "Stop"

Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem

function Get-ZipRelativePath {
  param(
    [string]$BasePath,
    [string]$FullPath
  )

  $base = [System.IO.Path]::GetFullPath($BasePath).TrimEnd("\", "/") + [System.IO.Path]::DirectorySeparatorChar
  $full = [System.IO.Path]::GetFullPath($FullPath)

  if (-not $full.StartsWith($base, [System.StringComparison]::OrdinalIgnoreCase)) {
    throw "Path is outside staging directory: $FullPath"
  }

  return $full.Substring($base.Length).Replace("\", "/")
}

$root = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path
$deployDir = Join-Path $root $OutputDirectory
$stage = Join-Path $deployDir "_hostinger_zip_stage"
$timestamp = Get-Date -Format "yyyyMMdd-HHmmss"
$zipPath = Join-Path $deployDir "NetToolsCloud-hostinger-node-linux-perms-$timestamp.zip"

if (-not (Test-Path $deployDir)) {
  New-Item -ItemType Directory -Path $deployDir | Out-Null
}

$resolvedDeploy = (Resolve-Path $deployDir).Path
if ($stage -notlike "$resolvedDeploy*") {
  throw "Refusing to stage outside deploy directory: $stage"
}

if (Test-Path $stage) {
  Remove-Item -LiteralPath $stage -Recurse -Force
}

New-Item -ItemType Directory -Path $stage | Out-Null

$topLevelFiles = @(
  ".env.example",
  ".gitignore",
  "eslint.config.mjs",
  "HOSTINGER_DEPLOY.md",
  "next.config.ts",
  "next-env.d.ts",
  "package.json",
  "package-lock.json",
  "postcss.config.mjs",
  "README.md",
  "tsconfig.json"
)

foreach ($file in $topLevelFiles) {
  $source = Join-Path $root $file
  if (Test-Path $source) {
    Copy-Item -LiteralPath $source -Destination $stage -Force
  }
}

foreach ($dir in @("src", "public", "protected", "scripts")) {
  $source = Join-Path $root $dir
  if (Test-Path $source) {
    Copy-Item -LiteralPath $source -Destination (Join-Path $stage $dir) -Recurse -Force
  }
}

if (Test-Path $zipPath) {
  Remove-Item -LiteralPath $zipPath -Force
}

$archive = [System.IO.Compression.ZipFile]::Open($zipPath, [System.IO.Compression.ZipArchiveMode]::Create)

try {
  $directoryMode = 0x41ED0000 # drwxr-xr-x
  $fileMode = 0x81A40000 # -rw-r--r--

  $directories = Get-ChildItem -LiteralPath $stage -Directory -Recurse -Force |
    Sort-Object FullName

  foreach ($directory in $directories) {
    $relativePath = (Get-ZipRelativePath -BasePath $stage -FullPath $directory.FullName) + "/"
    $entry = $archive.CreateEntry($relativePath)
    $entry.ExternalAttributes = $directoryMode
  }

  $files = Get-ChildItem -LiteralPath $stage -File -Recurse -Force |
    Sort-Object FullName

  foreach ($file in $files) {
    $relativePath = Get-ZipRelativePath -BasePath $stage -FullPath $file.FullName
    $entry = $archive.CreateEntry($relativePath, [System.IO.Compression.CompressionLevel]::Optimal)
    $entry.ExternalAttributes = $fileMode

    $inputStream = [System.IO.File]::OpenRead($file.FullName)
    try {
      $outputStream = $entry.Open()
      try {
        $inputStream.CopyTo($outputStream)
      } finally {
        $outputStream.Dispose()
      }
    } finally {
      $inputStream.Dispose()
    }
  }
} finally {
  $archive.Dispose()
}

Remove-Item -LiteralPath $stage -Recurse -Force

$zipItem = Get-Item -LiteralPath $zipPath
[pscustomobject]@{
  Zip = $zipItem.FullName
  SizeMB = [math]::Round($zipItem.Length / 1MB, 2)
}
