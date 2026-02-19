$ErrorActionPreference = "Stop"
$projectPath = "C:\Users\nithi\OneDrive\Desktop\Netflix project"
$remote = "https://github.com/sankunithishkumar/netflix.git"

Set-Location $projectPath

if (-not (Test-Path ".git")) {
    git init
}
git remote remove origin 2>$null
git remote add origin $remote
git add .
git status
git commit -m "Initial commit: Netflix-style movie app with auth and OMDb" -ErrorAction SilentlyContinue
git branch -M main
git push -u origin main
