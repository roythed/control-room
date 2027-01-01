// The page gets exactly two file operations, both checked again in main.js
const {contextBridge, ipcRenderer} = require('electron');
contextBridge.exposeInMainWorld('NATIVE', {kind: 'desktop', read: p => ipcRenderer.invoke('read', p), write: (p, b) => ipcRenderer.invoke('write', p, b)});
