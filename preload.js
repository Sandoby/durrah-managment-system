// Preload script for Electron security
const { contextBridge, ipcRenderer } = require('electron');

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electronAPI', {
  focusInput: (inputId) => ipcRenderer.invoke('focus-input', inputId),
  restoreInputFocus: () => ipcRenderer.invoke('restore-input-focus'),
  // Add any other IPC methods you need here
});

// Input focus management bridge
contextBridge.exposeInMainWorld('inputFocusAPI', {
  // Function to force focus on a specific input
  forceFocus: (inputId) => {
    const input = document.getElementById(inputId);
    if (input) {
      input.focus();
      return true;
    }
    return false;
  },
  
  // Function to restore focus to last active input
  restoreFocus: () => {
    if (window.restoreInputFocus) {
      return window.restoreInputFocus();
    }
    return false;
  },
  
  // Function to check if input is responsive
  isInputResponsive: (inputId) => {
    const input = document.getElementById(inputId);
    if (input && window.isInputResponsive) {
      return window.isInputResponsive(input);
    }
    return false;
  },
  
  // Function to force fix all inputs
  forceFixAll: () => {
    if (window.forceFixAllInputs) {
      return window.forceFixAllInputs();
    }
    return false;
  },
  
  // Function to check input status
  checkStatus: () => {
    if (window.checkInputStatus) {
      return window.checkInputStatus();
    }
    return false;
  },
  
  // Function to restart input monitoring
  restartMonitoring: () => {
    if (window.restartInputMonitoring) {
      return window.restartInputMonitoring();
    }
    return false;
  }
});

// Optional: Add any other initialization code here
console.log('Preload script loaded successfully');