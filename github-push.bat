@echo off
cd /d "C:\PRIVATE\AI\1. DEFINITIVNO\AISBP_LANDING_PAGE"

echo ========================================
echo   AISBP Landing Page - GitHub Push
echo ========================================
echo.

REM Provjera da li je git inicijalizovan
if not exist ".git" (
    echo Initializing Git repository...
    git init
)

REM Postavi main branch
git branch -M main

REM Dodaj remote ako ne postoji
git remote | findstr origin >nul
if errorlevel 1 (
    echo Adding remote origin...
    git remote add origin https://github.com/mulalicd/aisbp-landing-page.git
)

REM Dodaj sve fajlove
echo Adding files...
git add .

REM Commit
echo Committing changes...
git commit -m "Auto push update"

REM Push na GitHub
echo Pushing to GitHub...
git push -u origin main

echo.
echo ========================================
echo        PUSH COMPLETED
echo ========================================
pause