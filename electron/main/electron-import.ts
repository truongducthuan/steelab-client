// Workaround for electron module resolution issue
// In some Node.js versions, require('electron') resolves to the npm package
// instead of electron's internal bindings

// eslint-disable-next-line @typescript-eslint/no-explicit-any
let electronModule: any

try {
  // Try to get electron from process bindings (internal electron API)
  // This works when running inside electron's main process
  const binding = process._linkedBinding ? process._linkedBinding.bind(process) : null
  if (binding) {
    electronModule = {
      app: binding('electron_browser_app').app,
      BrowserWindow: binding('electron_browser_window').BrowserWindow,
      shell: binding('electron_browser_shell').shell,
      ipcMain: binding('electron_browser_ipc').ipcMain
    }
  }
} catch {
  // Fallback - this may or may not work depending on environment
}

// If bindings didn't work, try direct require
// This will fail if node_modules/electron/index.js is loaded instead
if (!electronModule || !electronModule.app) {
  try {
    // Use eval to avoid bundler processing
    // eslint-disable-next-line no-eval
    electronModule = eval("require('electron')")

    // Check if we got a string (path) instead of the module
    if (typeof electronModule === 'string') {
      throw new Error('Got electron path string instead of module')
    }
  } catch (e) {
    console.error('Failed to load electron module:', e)
    throw new Error('Could not load electron module. Make sure you are running inside electron.')
  }
}

export const app = electronModule.app
export const BrowserWindow = electronModule.BrowserWindow
export const shell = electronModule.shell
export const ipcMain = electronModule.ipcMain

export default electronModule
