@echo off
echo Switching to WebView approach...
echo.

REM Backup current main.js
if exist main.js (
    copy main.js main-backup.js
    echo Backed up main.js to main-backup.js
)

REM Copy WebView version
copy main-webview.js main.js
echo Copied main-webview.js to main.js

echo.
echo WebView approach activated!
echo Run: npm start
echo.
echo To switch back to original: copy main-backup.js main.js
pause 