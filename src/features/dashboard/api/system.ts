/**
 * System API - IPC wrapper functions
 * Separates API logic from UI components as per React Query best practices
 */

export async function getSystemInfo() {
  return window.electron.getSystemInfo()
}

export async function getAppVersion() {
  return window.electron.getVersion()
}

export async function ping() {
  return window.electron.ping()
}
