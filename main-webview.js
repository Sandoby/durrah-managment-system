const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');

function createWindow () {
  const win = new BrowserWindow({
    width: 1280,
    height: 800,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      webSecurity: false,
      enableRemoteModule: false,
      spellcheck: false,
      // Critical settings for webview
      backgroundThrottling: false,
      experimentalFeatures: false,
      enableWebSQL: false,
      offscreen: false,
      focusable: true,
      // WebView specific settings
      webgl: true,
      plugins: false,
      sandbox: false,
      // Enable preload for IPC communication
      preload: path.join(__dirname, 'preload.js'),
      // Additional focus settings
      nativeWindowOpen: false,
      allowRunningInsecureContent: true
    },
    // Window settings for better focus management
    show: false,
    autoHideMenuBar: true,
    focusable: true,
    alwaysOnTop: false,
    skipTaskbar: false,
    minimizable: true,
    maxiizable: true,
    closable: true,
    // New window settings
    thickFrame: true,
    titleBarStyle: 'default',
    // Additional focus settings
    acceptFirstMouse: true,
    hasShadow: true
  });

  // Show window when ready to prevent white screen
  win.once('ready-to-show', () => {
    win.show();
    // Ensure window is focused
    win.focus();
    // Force webContents focus
    win.webContents.focus();
  });

  // Load a simple HTML page that contains the webview
  win.loadFile('webview-container.html');
  
  // Handle webview events
  win.webContents.on('did-finish-load', () => {
    console.log('📄 WebView container loaded');
  });

  // Handle window focus events
  win.on('focus', () => {
    console.log('🪟 Electron window gained focus');
    // Ensure the web contents are focused
    win.webContents.focus();
  });

  // Handle window blur events
  win.on('blur', () => {
    console.log('🪟 Electron window lost focus');
  });

  // Handle window show events
  win.on('show', () => {
    console.log('🪟 Electron window shown');
    // Ensure window is focused when shown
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
}

// Handle IPC messages for input focus
ipcMain.handle('focus-input', async (event, inputId) => {
  console.log('🎯 IPC: Focusing input:', inputId);
  return true;
});

ipcMain.handle('restore-input-focus', async (event) => {
  console.log('🔄 IPC: Restoring input focus');
  return true;
});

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