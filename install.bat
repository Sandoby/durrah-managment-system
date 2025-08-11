@echo off
echo.
echo ===============================================
echo    Durrah Clinic Desktop App - Installation
echo ===============================================
echo.

REM Check if Node.js is installed
echo [1/5] Checking Node.js installation...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed!
    echo.
    echo Please download and install Node.js from: https://nodejs.org
    echo After installation, run this script again.
    echo.
    pause
    exit /b 1
) else (
    echo ✅ Node.js is installed
    node --version
)

echo.
echo [2/5] Checking npm...
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ npm is not available!
    pause
    exit /b 1
) else (
    echo ✅ npm is available
    npm --version
)

echo.
echo [3/5] Installing dependencies...
echo This may take a few minutes...
npm install
if %errorlevel% neq 0 (
    echo ❌ Installation failed!
    echo.
    echo Try running as Administrator or check your internet connection.
    pause
    exit /b 1
) else (
    echo ✅ Dependencies installed successfully
)

echo.
echo [4/5] Creating desktop shortcut...
echo @echo off > "Durrah Clinic.bat"
echo cd /d "%~dp0" >> "Durrah Clinic.bat"
echo npm start >> "Durrah Clinic.bat"
echo ✅ Shortcut created: Durrah Clinic.bat

echo.
echo [5/5] Testing application...
echo Starting Durrah Clinic app...
echo.
echo ===============================================
echo    Installation Complete! 🎉
echo ===============================================
echo.
echo To start the app:
echo   - Double-click "Durrah Clinic.bat"
echo   - Or run: npm start
echo.
echo To build .exe file:
echo   - Run: npm run build
echo.

npm start