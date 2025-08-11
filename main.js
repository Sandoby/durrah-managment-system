const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');

function createWindow () {
  const win = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 800,
    minHeight: 600,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      enableRemoteModule: false,
      spellcheck: false,
      backgroundThrottling: false,
      experimentalFeatures: false,
      enableWebSQL: false,
      offscreen: false,
      focusable: true,
      webgl: true,
      plugins: false,
      sandbox: false,
      preload: path.join(__dirname, 'preload.js'),
      nativeWindowOpen: false,
      webSecurity: false,
      allowRunningInsecureContent: true
    },
    show: false,
    autoHideMenuBar: true,
    focusable: true,
    alwaysOnTop: false,
    skipTaskbar: false,
    minimizable: true,
    maximizable: true,
    closable: true,
    thickFrame: true,
    titleBarStyle: 'default',
    acceptFirstMouse: true,
    hasShadow: true
  });

  win.once('ready-to-show', () => {
    win.show();
    win.focus();
    win.webContents.focus();
  });

  win.loadFile('login.html');

  win.webContents.on('did-finish-load', () => {
    console.log('📄 Page loaded, ensuring proper focus handling');
  });

  // Enhanced focus handling
  win.on('focus', () => {
    console.log('🪟 Electron window gained focus');
    // Trigger focus restoration
    setTimeout(() => {
      win.webContents.focus();
    }, 100);
  });

  win.on('blur', () => {
    console.log('🪟 Electron window lost focus');
  });

  win.on('show', () => {
    console.log('🪟 Electron window shown');
    setTimeout(() => {
      win.focus();
    }, 100);
  });

  // Handle webContents focus events
  win.webContents.on('focus', () => {
    console.log('🪟 WebContents gained focus');
  });

  win.webContents.on('blur', () => {
    console.log('🪟 WebContents lost focus');
  });

  // Auto tab switch functionality
  let autoSwitchInterval = null;
  
  function startAutoTabSwitch() {
    if (autoSwitchInterval) {
      clearInterval(autoSwitchInterval);
    }
    
    autoSwitchInterval = setInterval(() => {
      if (win.isFocused()) {
        console.log('🔄 Auto tab switch at OS level...');
        
        // Minimize and restore to trigger focus refresh
        win.minimize();
        setTimeout(() => {
          win.restore();
          win.focus();
          win.webContents.focus();
        }, 200);
      }
    }, 30000); // Every 30 seconds
  }

  // Start auto tab switch after 10 seconds
  setTimeout(() => {
    startAutoTabSwitch();
  }, 10000);

  // Handle IPC messages for input focus
  ipcMain.handle('focus-input', async (event, inputId) => {
    console.log('🎯 IPC: Focusing input:', inputId);
    win.webContents.focus();
    return true;
  });

  ipcMain.handle('restore-input-focus', async (event) => {
    console.log('🔄 IPC: Restoring input focus');
    win.focus();
    win.webContents.focus();
    return true;
  });

  ipcMain.handle('trigger-auto-switch', async (event) => {
    console.log('🔄 IPC: Triggering auto tab switch');
    win.minimize();
    setTimeout(() => {
      win.restore();
      win.focus();
      win.webContents.focus();
    }, 200);
    return true;
  });
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});
