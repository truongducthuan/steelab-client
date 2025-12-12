import { useState } from 'react'

interface PropertiesPanelProps {
  selectedElement: string | null
  onClose: () => void
}

type TabType = 'design' | 'prototype' | 'inspect'

const elementProperties: Record<string, { name: string; type: string }> = {
  header: { name: 'Header', type: 'Frame' },
  hero: { name: 'Hero Section', type: 'Frame' },
  features: { name: 'Features', type: 'Frame' }
}

export function PropertiesPanel({ selectedElement, onClose }: PropertiesPanelProps) {
  const [activeTab, setActiveTab] = useState<TabType>('design')

  const element = selectedElement ? elementProperties[selectedElement] : null

  return (
    <div className="flex w-72 flex-col border-l border-stitch-border bg-stitch-bg-secondary">
      {/* Panel header */}
      <div className="flex items-center justify-between border-b border-stitch-border px-4 py-3">
        <span className="text-sm font-medium">{element ? element.name : 'Properties'}</span>
        <button
          onClick={onClose}
          className="rounded p-1 text-stitch-text-secondary transition-colors hover:bg-stitch-surface hover:text-stitch-text"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>

      {/* Tab navigation */}
      <div className="flex border-b border-stitch-border">
        {(['design', 'prototype', 'inspect'] as TabType[]).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 px-4 py-2 text-xs font-medium capitalize transition-colors ${
              activeTab === tab
                ? 'border-b-2 border-stitch-accent text-stitch-text'
                : 'text-stitch-text-secondary hover:text-stitch-text'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Panel content */}
      <div className="flex-1 overflow-y-auto p-4">
        {!selectedElement ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="mb-3 rounded-full bg-stitch-surface p-3">
              <svg
                className="h-6 w-6 text-stitch-text-muted"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122"
                />
              </svg>
            </div>
            <p className="text-sm text-stitch-text-secondary">
              Select an element to see its properties
            </p>
          </div>
        ) : activeTab === 'design' ? (
          <div className="space-y-6">
            {/* Element info */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-stitch-text-muted">Type</span>
                <span className="text-xs text-stitch-text-secondary">{element?.type}</span>
              </div>
            </div>

            {/* Position & Size */}
            <div className="space-y-3">
              <h4 className="text-xs font-medium uppercase tracking-wider text-stitch-text-muted">
                Position & Size
              </h4>
              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="text-xs text-stitch-text-muted">X</label>
                  <input
                    type="number"
                    defaultValue={0}
                    className="w-full rounded-md border border-stitch-border bg-stitch-bg-tertiary px-2 py-1.5 text-sm text-stitch-text focus:border-stitch-accent focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-stitch-text-muted">Y</label>
                  <input
                    type="number"
                    defaultValue={0}
                    className="w-full rounded-md border border-stitch-border bg-stitch-bg-tertiary px-2 py-1.5 text-sm text-stitch-text focus:border-stitch-accent focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-stitch-text-muted">W</label>
                  <input
                    type="number"
                    defaultValue={1280}
                    className="w-full rounded-md border border-stitch-border bg-stitch-bg-tertiary px-2 py-1.5 text-sm text-stitch-text focus:border-stitch-accent focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-stitch-text-muted">H</label>
                  <input
                    type="number"
                    defaultValue={64}
                    className="w-full rounded-md border border-stitch-border bg-stitch-bg-tertiary px-2 py-1.5 text-sm text-stitch-text focus:border-stitch-accent focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Fill */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-medium uppercase tracking-wider text-stitch-text-muted">
                  Fill
                </h4>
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
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded border border-stitch-border bg-gray-900"></div>
                <input
                  type="text"
                  defaultValue="#111827"
                  className="flex-1 rounded-md border border-stitch-border bg-stitch-bg-tertiary px-2 py-1.5 text-sm text-stitch-text focus:border-stitch-accent focus:outline-none"
                />
                <input
                  type="number"
                  defaultValue={100}
                  className="w-14 rounded-md border border-stitch-border bg-stitch-bg-tertiary px-2 py-1.5 text-sm text-stitch-text focus:border-stitch-accent focus:outline-none"
                />
              </div>
            </div>

            {/* Stroke */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-medium uppercase tracking-wider text-stitch-text-muted">
                  Stroke
                </h4>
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
              <p className="text-xs text-stitch-text-muted">No stroke</p>
            </div>

            {/* Effects */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-medium uppercase tracking-wider text-stitch-text-muted">
                  Effects
                </h4>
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
              <p className="text-xs text-stitch-text-muted">No effects</p>
            </div>
          </div>
        ) : activeTab === 'prototype' ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="mb-3 rounded-full bg-stitch-surface p-3">
              <svg
                className="h-6 w-6 text-stitch-text-muted"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                />
              </svg>
            </div>
            <p className="text-sm text-stitch-text-secondary">Add interactions and animations</p>
            <button className="mt-3 text-sm text-stitch-accent hover:text-stitch-accent-hover">
              Add interaction
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <h4 className="text-xs font-medium uppercase tracking-wider text-stitch-text-muted">
              CSS Properties
            </h4>
            <div className="rounded-lg bg-stitch-bg-tertiary p-3">
              <pre className="text-xs text-stitch-text-secondary">
                {`.${selectedElement} {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  height: 64px;
  background: #111827;
}`}
              </pre>
            </div>
            <button className="flex w-full items-center justify-center gap-2 rounded-md border border-stitch-border py-2 text-sm text-stitch-text-secondary transition-colors hover:bg-stitch-surface hover:text-stitch-text">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                />
              </svg>
              Copy CSS
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
