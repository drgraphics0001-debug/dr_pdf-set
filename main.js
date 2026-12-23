const { app, BrowserWindow } = require('electron');
const path = require('path');

app.whenReady().then(() => {
  const win = new BrowserWindow({
    width: 1400, height: 900, autoHideMenuBar: true,
    icon: path.join(__dirname, 'build', 'icon.png')
  });
  win.maximize();
  win.loadFile(path.join(__dirname, 'app', 'index.html'));
});

app.on('window-all-closed', () => app.quit());
