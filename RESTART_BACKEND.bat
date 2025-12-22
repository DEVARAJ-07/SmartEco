@echo off
echo ===================================================
echo      RESTARTING SMARTECO BACKEND
echo ===================================================
echo.
echo Stopping old backend process...
taskkill /F /IM python.exe /FI "WINDOWTITLE eq *uvicorn*" 2>nul

echo.
echo Starting fresh backend with all new features...
cd smarteco\backend
start cmd /k "python -m uvicorn main:app --host 0.0.0.0 --port 8000 --reload"

echo.
echo ===================================================
echo Backend restarted successfully!
echo Check the new window for startup logs
echo ===================================================
pause
