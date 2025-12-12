/**
 * IPC Service - Wrapper for Electron IPC calls
 * Provides type-safe access to main process functions
 */

export const ipcService = {
  async getVersion() {
    return window.electron.getVersion()
  },

  async getSystemInfo() {
    return window.electron.getSystemInfo()
  },

  async ping() {
    return window.electron.ping()
  }
}
