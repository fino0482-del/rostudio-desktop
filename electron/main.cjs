const { app, BrowserWindow, ipcMain, shell } = require('electron')
const path = require('path')

const isDev = !app.isPackaged

let mainWindow

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 900,
    minHeight: 600,
    frame: true,
    titleBarStyle: 'hiddenInset',
    backgroundColor: '#06061a',
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
    },
    icon: path.join(__dirname, '..', 'public', 'icon.png'),
  })

  if (isDev) {
    mainWindow.loadURL('http://localhost:5173')
    mainWindow.webContents.openDevTools()
  } else {
    mainWindow.loadFile(path.join(__dirname, '..', 'dist', 'index.html'))
  }

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url)
    return { action: 'deny' }
  })

  mainWindow.on('closed', () => {
    mainWindow = null
  })
}

app.whenReady().then(createWindow)

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow()
  }
})

ipcMain.handle('get-platform', () => process.platform)
ipcMain.handle('get-version', () => app.getVersion())

ipcMain.handle('google-auth', async () => {
  const authWindow = new BrowserWindow({
    width: 500,
    height: 700,
    parent: mainWindow,
    modal: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
    },
  })

  const clientId = process.env.GOOGLE_CLIENT_ID || ''
  const redirectUri = 'http://localhost:5173/auth/callback'
  const scope = 'openid email profile'

  if (!clientId) {
    authWindow.close()
    return { success: false, error: 'Google Client ID not configured' }
  }

  const authUrl = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&response_type=code&scope=${encodeURIComponent(scope)}&access_type=offline&prompt=consent`

  authWindow.loadURL(authUrl)

  return new Promise((resolve) => {
    authWindow.webContents.on('will-redirect', (event, url) => {
      try {
        const urlObj = new URL(url)
        const code = urlObj.searchParams.get('code')
        if (code) {
          authWindow.close()
          resolve({ success: true, code })
        }
      } catch (e) {
        // ignore
      }
    })

    authWindow.on('closed', () => {
      resolve({ success: false, error: 'Auth window closed' })
    })
  })
})
