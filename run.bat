@echo off
echo Installing dependencies...
call npm install
echo.
echo Building the application...
call npm run build
echo.
echo Creating executable file...
call npm run electron-build
echo.
echo Done! The .exe file is in the dist folder.
pause
