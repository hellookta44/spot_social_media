const { app, BrowserWindow, Menu, shell, dialog } = require("electron");
const path = require("path");

if (!app.requestSingleInstanceLock()) app.quit();

let win;
function createWindow() {
  win = new BrowserWindow({
    width: 1440, height: 920, minWidth: 980, minHeight: 640,
    title: "Valuation Report Generator",
    backgroundColor: "#f2f4f6",
    icon: path.join(__dirname, "web", "icon.png"),
    autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true, spellcheck: true },
  });
  win.loadFile(path.join(__dirname, "web", "index.html"));

  // Ask where to save PDFs and project files.
  win.webContents.session.on("will-download", (_e, item) => {
    const file = dialog.showSaveDialogSync(win, { defaultPath: path.join(app.getPath("documents"), item.getFilename()) });
    if (file) item.setSavePath(file); else item.cancel();
  });
  // Open external links in the normal browser, never inside the app.
  win.webContents.setWindowOpenHandler(({ url }) => { if (/^https?:/.test(url)) shell.openExternal(url); return { action: "deny" }; });
  win.webContents.on("will-navigate", (e, url) => { if (!url.startsWith("file:")) { e.preventDefault(); if (/^https?:/.test(url)) shell.openExternal(url); } });
}

const isMac = process.platform === "darwin";
Menu.setApplicationMenu(Menu.buildFromTemplate([
  ...(isMac ? [{ role: "appMenu" }] : []),
  { label: "File", submenu: [isMac ? { role: "close" } : { role: "quit" }] },
  { role: "editMenu" },
  { label: "View", submenu: [{ role: "reload" }, { role: "resetZoom" }, { role: "zoomIn" }, { role: "zoomOut" }, { type: "separator" }, { role: "togglefullscreen" }] },
]));

app.on("second-instance", () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
app.whenReady().then(createWindow);
app.on("window-all-closed", () => { if (!isMac) app.quit(); });
app.on("activate", () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
