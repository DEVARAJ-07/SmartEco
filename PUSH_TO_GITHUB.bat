@echo off
echo ========================================
echo SmartEco GitHub Push Script
echo ========================================
echo.

REM Check if Git is installed
where git >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Git is not installed or not in PATH
    echo.
    echo Please install Git from: https://git-scm.com/download/win
    echo After installation, restart this script.
    echo.
    pause
    exit /b 1
)

echo Git found! Proceeding with push...
echo.

REM Navigate to project directory
cd /d "%~dp0"

REM Check if git repo is initialized
if not exist ".git" (
    echo Initializing Git repository...
    git init
    echo.
)

REM Add remote if not exists
git remote get-url origin >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo Adding remote repository...
    git remote add origin https://github.com/renishandrick/SmartEco.git
    echo.
) else (
    echo Remote already exists, updating URL...
    git remote set-url origin https://github.com/renishandrick/SmartEco.git
    echo.
)

REM Create .gitignore if it doesn't exist
if not exist ".gitignore" (
    echo Creating .gitignore file...
    (
        echo # Dependencies
        echo node_modules/
        echo __pycache__/
        echo *.pyc
        echo.
        echo # Environment
        echo .env
        echo .env.local
        echo.
        echo # Database
        echo *.db
        echo *.sqlite
        echo.
        echo # Build
        echo dist/
        echo build/
        echo.
        echo # Logs
        echo *.log
        echo.
        echo # ML Models
        echo *.pkl
        echo *.h5
        echo ml_models_trained/
    ) > .gitignore
    echo.
)

REM Stage files
echo Staging backend and .vscode folders...
git add smarteco/backend/
git add .vscode/
git add smarteco/frontend/src/components/Control3DPopup.jsx
git add smarteco/frontend/src/components/Controls.jsx
git add .gitignore
echo.

REM Show status
echo Current status:
git status --short
echo.

REM Commit
echo Creating commit...
git commit -m "Add backend with Cascadeur-style physics animations and enhanced 3D controls"
echo.

REM Set main branch
echo Setting main branch...
git branch -M main
echo.

REM Push to GitHub
echo Pushing to GitHub...
echo.
echo NOTE: You will be prompted for GitHub credentials
echo Username: Your GitHub username
echo Password: Use a Personal Access Token (not your password)
echo.
echo To create a token: GitHub Settings -^> Developer settings -^> Personal access tokens
echo.
pause

git push -u origin main

echo.
echo ========================================
echo Push completed!
echo Check: https://github.com/renishandrick/SmartEco
echo ========================================
pause
