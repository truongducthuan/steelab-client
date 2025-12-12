interface TopBarProps {
  onToggleSidebar: () => void
  onToggleRightPanel: () => void
  rightPanelOpen: boolean
}

export function TopBar({ onToggleSidebar, onToggleRightPanel, rightPanelOpen }: TopBarProps) {
  return (
    <header className="no-select flex h-12 items-center justify-between border-b border-stitch-border bg-stitch-bg-secondary px-3">
      {/* Left section */}
      <div className="flex items-center gap-2">
        <button
          onClick={onToggleSidebar}
          className="rounded-md p-2 text-stitch-text-secondary transition-colors hover:bg-stitch-surface hover:text-stitch-text"
          aria-label="Toggle sidebar"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>

        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-stitch-accent">
            <svg
              className="h-5 w-5 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 10V3L4 14h7v7l9-11h-7z"
              />
            </svg>
          </div>
          <span className="text-base font-semibold">Steelaw</span>
        </div>
      </div>

      {/* Center section - Project name */}
      <div className="absolute left-1/2 -translate-x-1/2">
        <button className="flex items-center gap-2 rounded-md px-3 py-1.5 text-sm text-stitch-text-secondary transition-colors hover:bg-stitch-surface hover:text-stitch-text">
          <span>Untitled Project</span>
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-2">
        {/* Undo/Redo */}
        <div className="flex items-center gap-1">
          <button
            className="rounded-md p-2 text-stitch-text-muted transition-colors hover:bg-stitch-surface hover:text-stitch-text disabled:opacity-40"
            disabled
            aria-label="Undo"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6"
              />
            </svg>
          </button>
          <button
            className="rounded-md p-2 text-stitch-text-muted transition-colors hover:bg-stitch-surface hover:text-stitch-text disabled:opacity-40"
            disabled
            aria-label="Redo"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 10h-10a8 8 0 00-8 8v2M21 10l-6 6m6-6l-6-6"
              />
            </svg>
          </button>
        </div>

        <div className="h-6 w-px bg-stitch-border" />

        {/* Preview button */}
        <button className="flex items-center gap-2 rounded-md px-3 py-1.5 text-sm text-stitch-text-secondary transition-colors hover:bg-stitch-surface hover:text-stitch-text">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <span>Preview</span>
        </button>

        {/* Toggle right panel */}
        <button
          onClick={onToggleRightPanel}
          className={`rounded-md p-2 transition-colors ${
            rightPanelOpen
              ? 'bg-stitch-surface text-stitch-text'
              : 'text-stitch-text-secondary hover:bg-stitch-surface hover:text-stitch-text'
          }`}
          aria-label="Toggle properties panel"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9 3v18m12-18v18H3V3h18z"
            />
          </svg>
        </button>

        {/* Export button */}
        <button className="flex items-center gap-2 rounded-md bg-stitch-accent px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-stitch-accent-hover">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
            />
          </svg>
          <span>Export</span>
        </button>
      </div>
    </header>
  )
}
