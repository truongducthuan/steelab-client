import { useState } from 'react'

interface SidebarProps {
  collapsed: boolean
  onCollapse: (collapsed: boolean) => void
}

type TabType = 'pages' | 'components' | 'assets' | 'layers'

interface NavItem {
  id: TabType
  label: string
  icon: React.ReactNode
}

const navItems: NavItem[] = [
  {
    id: 'pages',
    label: 'Pages',
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
        />
      </svg>
    )
  },
  {
    id: 'components',
    label: 'Components',
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M4 5a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4zM14 5a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM14 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z"
        />
      </svg>
    )
  },
  {
    id: 'assets',
    label: 'Assets',
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
        />
      </svg>
    )
  },
  {
    id: 'layers',
    label: 'Layers',
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
        />
      </svg>
    )
  }
]

const mockPages = [
  { id: '1', name: 'Home', icon: '🏠' },
  { id: '2', name: 'Dashboard', icon: '📊' },
  { id: '3', name: 'Settings', icon: '⚙️' }
]

const mockComponents = [
  { id: '1', name: 'Button', type: 'basic' },
  { id: '2', name: 'Card', type: 'basic' },
  { id: '3', name: 'Input', type: 'form' },
  { id: '4', name: 'Modal', type: 'overlay' },
  { id: '5', name: 'Table', type: 'data' },
  { id: '6', name: 'Chart', type: 'data' }
]

export function Sidebar({ collapsed, onCollapse }: SidebarProps) {
  const [activeTab, setActiveTab] = useState<TabType>('pages')

  if (collapsed) {
    return (
      <div className="flex w-14 flex-col border-r border-stitch-border bg-stitch-bg-secondary">
        <div className="flex flex-1 flex-col items-center gap-1 py-2">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id)
                onCollapse(false)
              }}
              className={`rounded-lg p-2.5 transition-colors ${
                activeTab === item.id
                  ? 'bg-stitch-surface text-stitch-text'
                  : 'text-stitch-text-secondary hover:bg-stitch-surface hover:text-stitch-text'
              }`}
              title={item.label}
            >
              {item.icon}
            </button>
          ))}
        </div>

        {/* Bottom tools */}
        <div className="flex flex-col items-center gap-1 border-t border-stitch-border py-2">
          <button
            className="rounded-lg p-2.5 text-stitch-text-secondary transition-colors hover:bg-stitch-surface hover:text-stitch-text"
            title="Settings"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
          </button>
          <button
            className="rounded-lg p-2.5 text-stitch-text-secondary transition-colors hover:bg-stitch-surface hover:text-stitch-text"
            title="Help"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex w-64 flex-col border-r border-stitch-border bg-stitch-bg-secondary">
      {/* Tab navigation */}
      <div className="flex border-b border-stitch-border">
        {navItems.map(item => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex flex-1 items-center justify-center gap-1.5 px-2 py-2.5 text-xs font-medium transition-colors ${
              activeTab === item.id
                ? 'border-b-2 border-stitch-accent text-stitch-text'
                : 'text-stitch-text-secondary hover:text-stitch-text'
            }`}
          >
            {item.icon}
            <span className="hidden sm:inline">{item.label}</span>
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="flex-1 overflow-y-auto p-3">
        {activeTab === 'pages' && (
          <div className="space-y-1">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-medium uppercase tracking-wider text-stitch-text-muted">
                Pages
              </span>
              <button className="rounded p-1 text-stitch-text-secondary transition-colors hover:bg-stitch-surface hover:text-stitch-text">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 4v16m8-8H4"
                  />
                </svg>
              </button>
            </div>
            {mockPages.map(page => (
              <button
                key={page.id}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-stitch-surface"
              >
                <span>{page.icon}</span>
                <span>{page.name}</span>
              </button>
            ))}
          </div>
        )}

        {activeTab === 'components' && (
          <div className="space-y-1">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-medium uppercase tracking-wider text-stitch-text-muted">
                Components
              </span>
              <button className="rounded p-1 text-stitch-text-secondary transition-colors hover:bg-stitch-surface hover:text-stitch-text">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {mockComponents.map(comp => (
                <button
                  key={comp.id}
                  className="flex flex-col items-center justify-center gap-1 rounded-lg border border-stitch-border bg-stitch-bg-tertiary p-3 text-center transition-colors hover:border-stitch-border-light hover:bg-stitch-surface"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded bg-stitch-surface">
                    <svg
                      className="h-4 w-4 text-stitch-text-secondary"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M4 5a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1V5z"
                      />
                    </svg>
                  </div>
                  <span className="text-xs">{comp.name}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'assets' && (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <div className="mb-3 rounded-full bg-stitch-surface p-4">
              <svg
                className="h-8 w-8 text-stitch-text-muted"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
            <p className="text-sm text-stitch-text-secondary">No assets yet</p>
            <button className="mt-3 text-sm text-stitch-accent hover:text-stitch-accent-hover">
              Upload assets
            </button>
          </div>
        )}

        {activeTab === 'layers' && (
          <div className="space-y-1">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-medium uppercase tracking-wider text-stitch-text-muted">
                Layers
              </span>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2 rounded-lg bg-stitch-surface px-3 py-2">
                <svg
                  className="h-4 w-4 text-stitch-text-secondary"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5z"
                  />
                </svg>
                <span className="text-sm">Header</span>
              </div>
              <div className="flex items-center gap-2 rounded-lg px-3 py-2 hover:bg-stitch-surface">
                <svg
                  className="h-4 w-4 text-stitch-text-secondary"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M4 6h16M4 12h16M4 18h7"
                  />
                </svg>
                <span className="text-sm">Content</span>
              </div>
              <div className="flex items-center gap-2 rounded-lg px-3 py-2 hover:bg-stitch-surface">
                <svg
                  className="h-4 w-4 text-stitch-text-secondary"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5z"
                  />
                </svg>
                <span className="text-sm">Footer</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Collapse button */}
      <button
        onClick={() => onCollapse(true)}
        className="flex items-center justify-center border-t border-stitch-border py-2 text-stitch-text-secondary transition-colors hover:bg-stitch-surface hover:text-stitch-text"
      >
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M11 19l-7-7 7-7m8 14l-7-7 7-7"
          />
        </svg>
      </button>
    </div>
  )
}
