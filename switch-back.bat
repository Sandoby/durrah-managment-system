@echo off
echo Switching back to original approach...
echo.

REM Restore original main.js
if exist main-backup.js (
    copy main-backup.js main.js
    echo Restored main.js from backup
) else (
    echo No backup found! Creating new main.js...
    echo const { app, BrowserWindow } = require('electron'); > main.js
    echo. >> main.js
    echo function createWindow () { >> main.js
    echo   const win = new BrowserWindow({ >> main.js
    echo     width: 1280, >> main.js
    echo     height: 800, >> main.js
    echo     webPreferences: { >> main.js
    echo       nodeIntegration: false, >> main.js
    echo       contextIsolation: true >> main.js
    echo     } >> main.js
    echo   }); >> main.js
    echo   win.loadFile('login.html'); >> main.js
    echo } >> main.js
    echo. >> main.js
    echo app.whenReady().then(createWindow); >> main.js
    echo. >> main.js
    echo app.on('window-all-closed', () => { >> main.js
    echo   if (process.platform !== 'darwin') { >> main.js
    echo     app.quit(); >> main.js
    echo   } >> main.js
    echo }); >> main.js
)

echo.
echo Original approach restored!
echo Run: npm start
pause 