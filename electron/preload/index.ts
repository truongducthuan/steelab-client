import { contextBridge, ipcRenderer } from 'electron'
import type { IpcChannelName, IpcChannels, IpcResponse } from '../main/ipc/types'

// Type-safe API exposed to renderer
export interface ElectronAPI {
  invoke: <T extends IpcChannelName>(channel: T) => Promise<IpcResponse<IpcChannels[T]>>
  getVersion: () => Promise<IpcResponse<string>>
  getSystemInfo: () => Promise<IpcResponse<IpcChannels['system:getInfo']>>
  ping: () => Promise<IpcResponse<string>>
}

// Expose protected methods that allow the renderer process to use
// ipcRenderer without exposing the entire object
const electronAPI: ElectronAPI = {
  invoke: <T extends IpcChannelName>(channel: T) => {
    return ipcRenderer.invoke(channel)
  },
  getVersion: () => ipcRenderer.invoke('app:getVersion'),
  getSystemInfo: () => ipcRenderer.invoke('system:getInfo'),
  ping: () => ipcRenderer.invoke('app:ping')
}

// Use contextBridge for secure exposure to renderer
contextBridge.exposeInMainWorld('electron', electronAPI)

// Type declaration for window.electron
declare global {
  interface Window {
    electron: ElectronAPI
  }
}
