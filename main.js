'use strict';
const { app, BrowserWindow, ipcMain, shell } = require('electron');
const path = require('path');
const os = require('os');
const fs = require('fs');
const { execFile } = require('child_process');
let mainWindow;
function run(command, args, timeout = 15000) {
  return new Promise(resolve => execFile(command, args, { windowsHide: true, timeout, maxBuffer: 1024 * 1024 }, (error, stdout, stderr) => resolve({ ok: !error, stdout: stdout || '', stderr: stderr || '', error: error ? error.message : null })));
}
function createWindow() {
  mainWindow = new BrowserWindow({ width: 1240, height: 800, minWidth: 980, minHeight: 650, backgroundColor: '#101317', title: 'SEIF SECURITY', webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false, sandbox: false } });
  mainWindow.loadFile(path.join(__dirname, 'src', 'index.html'));
  mainWindow.webContents.setWindowOpenHandler(({ url }) => { if (url.startsWith('https://')) shell.openExternal(url); return { action: 'deny' }; });
}
app.whenReady().then(() => { createWindow(); app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); }); });
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
ipcMain.handle('system:info', async () => ({ platform: process.platform, release: os.release(), arch: os.arch(), hostname: os.hostname(), version: os.version ? os.version() : 'Windows' }));
ipcMain.handle('browsers:list', async () => {
  if (process.platform !== 'win32') return [];
  const result = await run('tasklist.exe', ['/FO', 'CSV', '/NH']);
  if (!result.ok) return [];
  const names = [['chrome.exe','Google Chrome'],['msedge.exe','Microsoft Edge'],['firefox.exe','Mozilla Firefox'],['opera.exe','Opera'],['brave.exe','Brave'],['vivaldi.exe','Vivaldi']];
  return names.map(([image,label]) => ({ image, label, processes: result.stdout.split(/\r?\n/).filter(line => line.toLowerCase().startsWith('"' + image + '"')).length })).filter(x => x.processes > 0);
});
ipcMain.handle('browsers:close', async (_event, image) => {
  const allowed = ['chrome.exe','msedge.exe','firefox.exe','opera.exe','brave.exe','vivaldi.exe'];
  if (!allowed.includes(image)) return { ok: false, message: 'Unsupported browser process.' };
  const result = await run('taskkill.exe', ['/IM', image]);
  return result.ok ? { ok: true, message: 'Close request sent to Windows.' } : { ok: false, message: 'Windows could not close this browser. It may contain unsaved work or require additional permissions.' };
});
ipcMain.handle('security:defenderQuickScan', async () => {
  if (process.platform !== 'win32') return { ok: false, message: 'Available on Windows only.' };
  const candidates = [path.join(process.env.ProgramFiles || 'C:\\Program Files','Windows Defender','MpCmdRun.exe'), path.join(process.env['ProgramFiles(x86)'] || 'C:\\Program Files (x86)','Windows Defender','MpCmdRun.exe')];
  const cli = candidates.find(p => fs.existsSync(p));
  if (!cli) return { ok: false, message: 'Microsoft Defender command-line scanner was not found. Your Windows security provider may be different.' };
  const result = await run(cli, ['-Scan','-ScanType','1'], 30 * 60 * 1000);
  return { ok: result.ok, message: result.ok ? 'Microsoft Defender quick scan completed. Check Windows Security for the detailed result.' : 'The scan could not be completed. Open Windows Security to check your protection status.', detail: result.stderr || result.stdout };
});
ipcMain.handle('usb:list', async () => {
  if (process.platform !== 'win32') return [];
  const result = await run('wmic.exe', ['logicaldisk','where','drivetype=2','get','caption,volumename','/format:csv']);
  if (!result.ok) return [];
  return result.stdout.split(/\r?\n/).slice(1).map(line => line.trim()).filter(Boolean).map(line => { const p = line.split(','); return { drive: p[1] || '', name: p[2] || 'Removable drive' }; }).filter(x => x.drive);
});
