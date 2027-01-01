// Dedicated desktop window for the app: no browser, no address bar, no access beyond its own folder.
const {app, BrowserWindow, protocol, ipcMain, shell, session, Menu} = require('electron');
const fs = require('fs'), path = require('path');
const SITE = path.join(__dirname, 'site'), ORIGIN = 'app://heder';
const TYPES = {'.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2', '.png': 'image/png', '.pdf': 'application/pdf'};
protocol.registerSchemesAsPrivileged([{scheme: 'app', privileges: {standard: true, secure: true, supportFetchAPI: true}}]);

// Windows and Linux: next to the program, so the whole folder moves together. Mac, or a read-only place: the user's own app folder.
const home = () => {
  if (process.env.HB_HOME) return process.env.HB_HOME;
  if (process.platform !== 'darwin' && app.isPackaged) { const d = path.dirname(process.execPath); try { const t = path.join(d, '.w'); fs.writeFileSync(t, ''); fs.unlinkSync(t); return d; } catch {} }
  return app.getPath('userData');
};
let HOME, DATA, NEW;
const OK = /^[\w-][\w.-]*(\/[\w-][\w.-]*)?$/;
const where = p => { if (typeof p !== 'string' || !OK.test(p)) throw Error('path'); if (p.startsWith('data/')) { if (!/^data\/progress\.(css|js)$/.test(p)) throw Error('path'); return path.join(DATA, p.slice(5)); } return path.join(NEW, p); };
const pick = p => { const n = path.join(NEW, p); return fs.existsSync(n) ? n : path.join(SITE, p); };
const mine = e => { const f = e.senderFrame; if (!f || f.parent || !f.url.startsWith(ORIGIN + '/')) throw Error('origin'); };

app.setName('Control Room'); // the settings folder keeps its first name, so a renamed program finds what was saved before
if (!app.commandLine.hasSwitch('user-data-dir')) app.setPath('userData', path.join(app.getPath('appData'), 'Heder Bakara'));
for (const x of ['disable-component-update', 'disable-background-networking']) app.commandLine.appendSwitch(x);
if (!app.requestSingleInstanceLock()) app.quit();
else app.whenReady().then(() => {
  HOME = home(); DATA = path.join(HOME, 'data'); NEW = path.join(HOME, 'update');
  // A newer program replaces any older downloaded update, but keeps the server settings
  const mark = path.join(HOME, 'update', '.base'), v = app.getVersion(); let was = ''; try { was = fs.readFileSync(mark, 'utf8'); } catch {}
  if (was !== v) { let cfg; try { cfg = fs.readFileSync(path.join(NEW, 'config.js')); } catch {} fs.rmSync(NEW, {recursive: true, force: true}); fs.mkdirSync(NEW, {recursive: true}); if (cfg) fs.writeFileSync(path.join(NEW, 'config.js'), cfg); fs.writeFileSync(mark, v); }

  protocol.handle('app', r => {
    let p; try { p = decodeURIComponent(new URL(r.url).pathname).slice(1) || 'index.html'; } catch { return new Response('', {status: 400}); }
    if (!OK.test(p) || p.startsWith('data/')) return new Response('', {status: 404});
    try { return new Response(fs.readFileSync(pick(p)), {headers: {'content-type': TYPES[path.extname(p)] || 'application/octet-stream', 'x-content-type-options': 'nosniff', 'cache-control': 'no-store'}}); } catch { return new Response('', {status: 404}); }
  });
  ipcMain.handle('read', (e, p) => { mine(e); try { return fs.readFileSync(where(p), 'utf8'); } catch (x) { if (x.code === 'ENOENT') return null; throw x; } });
  ipcMain.handle('write', (e, p, b) => { mine(e); const f = where(p); if (!(b instanceof Uint8Array) || b.length > 64e6) throw Error('data'); fs.mkdirSync(path.dirname(f), {recursive: true}); fs.writeFileSync(f + '.tmp', b); fs.renameSync(f + '.tmp', f); });

  const s = session.defaultSession; s.setSpellCheckerEnabled(false); s.setPermissionRequestHandler((w, p, cb) => cb(p === 'clipboard-sanitized-write')); s.setPermissionCheckHandler((w, p) => p === 'clipboard-sanitized-write');
  if (process.platform !== 'darwin') Menu.setApplicationMenu(null);
  const open = () => {
    const w = new BrowserWindow({width: 1240, height: 860, minWidth: 380, minHeight: 560, title: 'Control Room', backgroundColor: '#00454d', icon: path.join(__dirname, 'icon.png'), webPreferences: {preload: path.join(__dirname, 'preload.js'), sandbox: true, contextIsolation: true, nodeIntegration: false, webviewTag: false, devTools: !app.isPackaged, spellcheck: false}});
    w.webContents.on('will-navigate', (e, u) => { if (!u.startsWith(ORIGIN + '/')) e.preventDefault(); });
    w.webContents.setWindowOpenHandler(({url}) => { if (url === ORIGIN + '/manual.pdf') { const t = path.join(app.getPath('temp'), 'control-room-guide.pdf'); fs.copyFileSync(pick('manual.pdf'), t); shell.openPath(t); } else if (url.startsWith('https://')) shell.openExternal(url); return {action: 'deny'}; });
    w.webContents.on('before-input-event', (e, i) => { if (i.type !== 'keyDown') return; if (i.key === 'F11') w.setFullScreen(!w.isFullScreen()); if ((i.control || i.meta) && ['=', '+', '-', '0'].includes(i.key)) { w.webContents.setZoomLevel(i.key === '0' ? 0 : w.webContents.getZoomLevel() + (i.key === '-' ? -.5 : .5)); e.preventDefault(); } });
    w.loadURL(ORIGIN + '/index.html');
  };
  open(); app.on('activate', () => { if (!BrowserWindow.getAllWindows().length) open(); });
  app.on('second-instance', () => { const w = BrowserWindow.getAllWindows()[0]; if (w) { if (w.isMinimized()) w.restore(); w.focus(); } });
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
