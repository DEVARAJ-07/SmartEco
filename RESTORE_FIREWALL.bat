@echo off
echo ===================================================
echo      RESTORING WINDOWS FIREWALL SECURITY
echo ===================================================
echo.
echo Requesting Admin Privileges...
powershell -Command "Start-Process cmd -Verb RunAs -ArgumentList '/k netsh advfirewall set allprofiles state on'"
echo.
echo Firewall Restored!
pause
