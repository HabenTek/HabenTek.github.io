# Build and push static site to gh-pages (same as peaceiris action, no GitHub Actions runners needed).
$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
$website = Join-Path $root "my-website"
$dest = Join-Path $env:TEMP "habentek-gh-pages"

Push-Location $website
npm run build
Pop-Location

if (Test-Path $dest) { Remove-Item -Recurse -Force $dest }
New-Item -ItemType Directory -Path $dest | Out-Null
Copy-Item -Recurse -Force (Join-Path $website "out\*") $dest

Push-Location $dest
git init
git add -A
git commit -m "Deploy static site"
git branch -M gh-pages
if (-not (git remote | Select-String -Quiet "origin")) {
  git remote add origin https://github.com/HabenTek/HabenTek.github.io.git
}
git push -f origin gh-pages
Pop-Location

Write-Host "Pushed to gh-pages. Live URL updates after GitHub 'pages build and deployment' succeeds."