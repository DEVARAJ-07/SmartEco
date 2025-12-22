@echo off
echo ========================================
echo Starting SmartEco Application
echo ========================================
echo.
echo This will start both Backend and Frontend
echo.

cd /d "%~dp0"

echo [1/2] Starting Backend Server...
start "SmartEco Backend" cmd /k "cd backend && start_backend.bat"

timeout /t 3 /nobreak > nul

echo [2/2] Starting Frontend Server...
start "SmartEco Frontend" cmd /k "cd frontend && start_frontend.bat"

echo.
echo ========================================
echo SmartEco Started Successfully!
echo ========================================
echo.
echo Backend:  http://localhost:8000
echo Frontend: http://localhost:5173
echo.
echo Two terminal windows have been opened.
echo Close them to stop the servers.
echo.
pause
