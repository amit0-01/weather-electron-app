const { app, BrowserWindow } = require('electron')

function createWindow () {
  // Create the browser window.
  const win = new BrowserWindow({
    width: 1800,
    height: 1500,
    webPreferences: {
      nodeIntegration: true
    }
  })


  // and load the index.html of the app.
  win.loadFile('index.html')
}

app.whenReady().then(createWindow)