import { ipcMain, app } from 'electron'
import * as os from 'os'
import type { IpcChannels, IpcResponse } from './types'

/**
 * Register all IPC handlers
 * Following secure IPC patterns: contextBridge + ipcRenderer.invoke / ipcMain.handle
 */
export function registerIpcHandlers(): void {
  // Example: Get app version
  ipcMain.handle('app:getVersion', (): IpcResponse<string> => {
    try {
      return {
        success: true,
        data: app.getVersion()
      }
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error'
      }
    }
  })

  // Example: Get system info
  ipcMain.handle('system:getInfo', (): IpcResponse<IpcChannels['system:getInfo']> => {
    try {
      return {
        success: true,
        data: {
          platform: process.platform,
          arch: process.arch,
          version: os.release(),
          hostname: os.hostname()
        }
      }
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error'
      }
    }
  })

  // Example: Ping handler for testing IPC
  ipcMain.handle('app:ping', (): IpcResponse<string> => {
    return {
      success: true,
      data: 'pong'
    }
  })
}
