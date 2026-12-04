$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$destination = Join-Path $root 'src/fonts'
$temp = Join-Path ([System.IO.Path]::GetTempPath()) ('horror-fonts-' + [guid]::NewGuid())
$families = @{'amatic-sc' = @(400,700); 'rubik' = @(400,500); 'source-code-pro' = @(400)}
try {
  New-Item -ItemType Directory -Path $temp -Force | Out-Null
  npm install --prefix $temp --no-package-lock --ignore-scripts --no-audit --no-fund '@fontsource/amatic-sc@5' '@fontsource/rubik@5' '@fontsource/source-code-pro@5'
  if ($LASTEXITCODE -ne 0) { throw 'Font download failed.' }
  New-Item -ItemType Directory -Path $destination -Force | Out-Null
  foreach ($family in $families.Keys) {
    $package = Join-Path $temp "node_modules/@fontsource/$family"
    foreach ($weight in $families[$family]) {
      $name = "$family-latin-$weight-normal.woff2"
      Copy-Item (Join-Path $package "files/$name") (Join-Path $destination $name) -Force
    }
    Copy-Item (Join-Path $package 'LICENSE') (Join-Path $destination "$family-LICENSE.txt") -Force
  }
  Write-Host 'Local fonts and licenses installed in src/fonts.'
} finally {
  if (Test-Path $temp) { Remove-Item $temp -Recurse -Force }
}
