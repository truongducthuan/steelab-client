import { contextBridge, ipcRenderer } from 'electron'
import type { IpcChannelName, IpcChannels, IpcResponse } from '../main/ipc/types'

// Type-safe API exposed to renderer
export interface ElectronAPI {
  invoke: <T extends IpcChannelName>(channel: T) => Promise<IpcResponse<IpcChannels[T]>>
  getVersion: () => Promise<IpcResponse<string>>
  getSystemInfo: () => Promise<IpcResponse<IpcChannels['system:getInfo']>>
  ping: () => Promise<IpcResponse<string>>
  // Window controls
  minimize: () => Promise<void>
  maximize: () => Promise<void>
  close: () => Promise<void>
  isMaximized: () => Promise<boolean>
  onMaximizeChange: (callback: (isMaximized: boolean) => void) => void
}

// Expose protected methods that allow the renderer process to use
// ipcRenderer without exposing the entire object
const electronAPI: ElectronAPI = {
  invoke: <T extends IpcChannelName>(channel: T) => {
    return ipcRenderer.invoke(channel)
  },
  getVersion: () => ipcRenderer.invoke('app:getVersion'),
  getSystemInfo: () => ipcRenderer.invoke('system:getInfo'),
  ping: () => ipcRenderer.invoke('app:ping'),
  // Window controls
  minimize: () => ipcRenderer.invoke('window:minimize'),
  maximize: () => ipcRenderer.invoke('window:maximize'),
  close: () => ipcRenderer.invoke('window:close'),
  isMaximized: () => ipcRenderer.invoke('window:isMaximized'),
  onMaximizeChange: (callback: (isMaximized: boolean) => void) => {
    ipcRenderer.on('window:maximize-change', (_event, isMaximized: boolean) => {
      callback(isMaximized)
    })
  }
}

// Use contextBridge for secure exposure to renderer
contextBridge.exposeInMainWorld('electron', electronAPI)

// Type declaration for window.electron
declare global {
  interface Window {
    electron: ElectronAPI
  }
}
