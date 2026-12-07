'use strict';
const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('seifSecurity', {
  getSystemInfo: () => ipcRenderer.invoke('system:info'),
  listBrowsers: () => ipcRenderer.invoke('browsers:list'),
  closeBrowser: image => ipcRenderer.invoke('browsers:close', image),
  runDefenderQuickScan: () => ipcRenderer.invoke('security:defenderQuickScan'),
  listUsbDrives: () => ipcRenderer.invoke('usb:list')
});
