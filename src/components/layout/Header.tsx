import { useState, useEffect } from 'react'

interface HeaderProps {
  title?: string
}

export function Header({ title = 'Legal AI' }: HeaderProps) {
  const [isMaximized, setIsMaximized] = useState(false)
  const [isElectron, setIsElectron] = useState(false)
  const [isMac, setIsMac] = useState(false)

  useEffect(() => {
    // Check if running in Electron
    const isRunningInElectron = !!window.electron
    setIsElectron(isRunningInElectron)

    // Detect macOS
    const isMacOS = navigator.platform.toLowerCase().includes('mac')
    setIsMac(isMacOS)

    // Listen for maximize state changes
    if (isRunningInElectron) {
      const electron = window.electron
      if (electron?.onMaximizeChange) {
        electron.onMaximizeChange((maximized: boolean) => {
          setIsMaximized(maximized)
        })
      }
    }
  }, [])

  const handleMinimize = () => {
    const electron = window.electron
    if (electron?.minimize) {
      electron.minimize()
    }
  }

  const handleMaximize = () => {
    const electron = window.electron
    if (electron?.maximize) {
      electron.maximize()
    }
  }

  const handleClose = () => {
    const electron = window.electron
    if (electron?.close) {
      electron.close()
    }
  }

  // Calculate left padding for macOS traffic lights
  const leftPadding = isElectron && isMac ? 'pl-20' : 'pl-4'

  return (
    <header
      className="h-10 bg-surface-light dark:bg-surface-dark border-b border-border-light dark:border-border-dark flex items-center justify-between select-none shrink-0"
      style={{ WebkitAppRegion: 'drag' } as React.CSSProperties}
    >
      {/* Left side - App title */}
      <div className={`flex items-center gap-2 pr-4 ${leftPadding}`}>
        <div className="w-5 h-5 rounded bg-primary flex items-center justify-center">
          <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.5}
              d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3"
            />
          </svg>
        </div>
        <span className="text-sm font-semibold text-text-primary-light dark:text-text-primary-dark">
          {title}
        </span>
      </div>

      {/* Right side - Window controls (only on Windows/Linux, not macOS) */}
      {isElectron && !isMac && (
        <div
          className="flex items-center h-full"
          style={{ WebkitAppRegion: 'no-drag' } as React.CSSProperties}
        >
          {/* Minimize */}
          <button
            onClick={handleMinimize}
            className="h-full px-4 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors flex items-center justify-center"
            title="Thu nhỏ"
          >
            <svg
              className="w-4 h-4 text-text-secondary-light dark:text-text-secondary-dark"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
            </svg>
          </button>

          {/* Maximize/Restore */}
          <button
            onClick={handleMaximize}
            className="h-full px-4 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors flex items-center justify-center"
            title={isMaximized ? 'Khôi phục' : 'Phóng to'}
          >
            {isMaximized ? (
              <svg
                className="w-3.5 h-3.5 text-text-secondary-light dark:text-text-secondary-dark"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 4H6a2 2 0 00-2 2v2m0 8v2a2 2 0 002 2h2m8-16h2a2 2 0 012 2v2m0 8v2a2 2 0 01-2 2h-2"
                />
              </svg>
            ) : (
              <svg
                className="w-3.5 h-3.5 text-text-secondary-light dark:text-text-secondary-dark"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
                />
              </svg>
            )}
          </button>

          {/* Close */}
          <button
            onClick={handleClose}
            className="h-full px-4 hover:bg-red-500 hover:text-white transition-colors flex items-center justify-center group"
            title="Đóng"
          >
            <svg
              className="w-4 h-4 text-text-secondary-light dark:text-text-secondary-dark group-hover:text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
      )}

      {/* macOS - empty space on right since we use native traffic lights */}
      {isElectron && isMac && <div className="w-4" />}

      {/* Web fallback - just show version label */}
      {!isElectron && (
        <div className="pr-4">
          <span className="text-xs text-text-secondary-light dark:text-text-secondary-dark">
            Web Version
          </span>
        </div>
      )}
    </header>
  )
}
