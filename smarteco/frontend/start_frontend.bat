@echo off
echo ========================================
echo Starting SmartEco Frontend
echo ========================================
echo.

cd /d "%~dp0"

echo Installing dependencies (if needed)...
call npm install

echo.
echo Starting Vite dev server...
echo Frontend will be available at http://localhost:5173
echo.

npm run dev
