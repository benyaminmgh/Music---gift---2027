$ErrorActionPreference = "Stop"

$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$Dist = Join-Path $Root "dist"
$DataSource = Join-Path $Root "data"
$DataTarget = Join-Path $Dist "data"

$RequiredFiles = @("index.html", "styles.css", "app.js", "check-links.html")
foreach ($File in $RequiredFiles) {
    $Source = Join-Path $Root $File
    if (-not (Test-Path $Source -PathType Leaf)) {
        throw "Required website file is missing: $File"
    }
}

$Manifest = Join-Path $DataSource "tracks.json"
if (-not (Test-Path $Manifest -PathType Leaf)) {
    throw "Required manifest is missing: data/tracks.json"
}

if (Test-Path $Dist) {
    Remove-Item $Dist -Recurse -Force
}

New-Item -ItemType Directory -Path $Dist | Out-Null
New-Item -ItemType Directory -Path $DataTarget | Out-Null

foreach ($File in $RequiredFiles) {
    Copy-Item (Join-Path $Root $File) $Dist
}
Copy-Item $Manifest $DataTarget

Write-Host ""
Write-Host "MG27 deployment folder is ready:" -ForegroundColor Green
Write-Host $Dist
Write-Host ""
Write-Host "Only website files were copied. The .git folder and repository metadata were excluded."
