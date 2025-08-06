const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow () {
  const win = new BrowserWindow({
    width: 295,
    height: 70,
    alwaysOnTop: true,   // ✅ Always float on top
    frame: false,        // ✅ Hide title bar (frameless)
    transparent: false,  // Set to true if you want the background to be see-through
    resizable: false,    // Optional: prevent resizing
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  win.loadFile('index.html');
}

app.whenReady().then(createWindow);
