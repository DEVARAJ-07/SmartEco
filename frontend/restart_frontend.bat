@echo off
echo ========================================
echo Restarting SmartEco Frontend
echo ========================================
echo.
echo Stopping any running frontend servers...

taskkill /F /IM node.exe 2>nul
timeout /t 2 /nobreak > nul

echo.
echo Starting fresh frontend server...
cd /d "%~dp0"

npm run dev
