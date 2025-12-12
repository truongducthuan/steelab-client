import { useState } from 'react'

interface CanvasProps {
  selectedElement: string | null
  onSelectElement: (id: string | null) => void
}

type DeviceType = 'desktop' | 'tablet' | 'mobile'

const deviceSizes: Record<DeviceType, { width: number; height: number; label: string }> = {
  desktop: { width: 1280, height: 800, label: 'Desktop' },
  tablet: { width: 768, height: 1024, label: 'Tablet' },
  mobile: { width: 375, height: 812, label: 'Mobile' }
}

export function Canvas({ selectedElement, onSelectElement }: CanvasProps) {
  const [device, setDevice] = useState<DeviceType>('desktop')
  const [zoom, setZoom] = useState(50)

  const currentDevice = deviceSizes[device]
  const scale = zoom / 100

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-stitch-bg">
      {/* Canvas toolbar */}
      <div className="flex items-center justify-between border-b border-stitch-border bg-stitch-bg-secondary px-4 py-2">
        {/* Device selector */}
        <div className="flex items-center gap-1 rounded-lg bg-stitch-bg-tertiary p-1">
          {(Object.keys(deviceSizes) as DeviceType[]).map(d => (
            <button
              key={d}
              onClick={() => setDevice(d)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                device === d
                  ? 'bg-stitch-surface text-stitch-text'
                  : 'text-stitch-text-secondary hover:text-stitch-text'
              }`}
            >
              {d === 'desktop' && (
                <svg
                  className="mr-1.5 inline h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              )}
              {d === 'tablet' && (
                <svg
                  className="mr-1.5 inline h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M12 18h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                  />
                </svg>
              )}
              {d === 'mobile' && (
                <svg
                  className="mr-1.5 inline h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
                  />
                </svg>
              )}
              {deviceSizes[d].label}
            </button>
          ))}
        </div>

        {/* Zoom controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setZoom(Math.max(25, zoom - 25))}
            className="rounded p-1 text-stitch-text-secondary transition-colors hover:bg-stitch-surface hover:text-stitch-text"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
            </svg>
          </button>
          <span className="min-w-[3rem] text-center text-xs text-stitch-text-secondary">
            {zoom}%
          </span>
          <button
            onClick={() => setZoom(Math.min(200, zoom + 25))}
            className="rounded p-1 text-stitch-text-secondary transition-colors hover:bg-stitch-surface hover:text-stitch-text"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4v16m8-8H4"
              />
            </svg>
          </button>
          <button
            onClick={() => setZoom(100)}
            className="ml-2 rounded px-2 py-1 text-xs text-stitch-text-secondary transition-colors hover:bg-stitch-surface hover:text-stitch-text"
          >
            Reset
          </button>
        </div>

        {/* Current size */}
        <div className="text-xs text-stitch-text-muted">
          {currentDevice.width} × {currentDevice.height}
        </div>
      </div>

      {/* Canvas area */}
      <div className="flex flex-1 items-center justify-center overflow-auto bg-stitch-bg p-8">
        <div
          className="relative overflow-hidden rounded-lg bg-white shadow-2xl transition-all duration-300"
          style={{
            width: currentDevice.width * scale,
            height: currentDevice.height * scale,
            minWidth: currentDevice.width * scale,
            minHeight: currentDevice.height * scale
          }}
          onClick={() => onSelectElement(null)}
        >
          {/* Preview content - Mock UI */}
          <div
            className="h-full w-full origin-top-left"
            style={{
              transform: `scale(${scale})`,
              width: currentDevice.width,
              height: currentDevice.height
            }}
          >
            {/* Mock Header */}
            <div
              className={`flex h-16 items-center justify-between bg-gray-900 px-6 ${
                selectedElement === 'header' ? 'ring-2 ring-stitch-accent' : ''
              }`}
              onClick={e => {
                e.stopPropagation()
                onSelectElement('header')
              }}
            >
              <div className="flex items-center gap-4">
                <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                <span className="font-semibold text-white">Steelaw</span>
              </div>
              <div className="flex items-center gap-6">
                <span className="text-sm text-gray-300">Dashboard</span>
                <span className="text-sm text-gray-300">Documents</span>
                <span className="text-sm text-gray-300">Search</span>
                <div className="h-8 w-8 rounded-full bg-gray-600"></div>
              </div>
            </div>

            {/* Mock Hero Section */}
            <div
              className={`flex flex-col items-center justify-center bg-gradient-to-b from-gray-900 to-gray-800 px-6 py-20 text-center ${
                selectedElement === 'hero' ? 'ring-2 ring-stitch-accent' : ''
              }`}
              onClick={e => {
                e.stopPropagation()
                onSelectElement('hero')
              }}
            >
              <h1 className="mb-4 text-5xl font-bold text-white">AI Legal Assistant</h1>
              <p className="mb-8 max-w-2xl text-lg text-gray-400">
                Simplify legal compliance for Vietnamese businesses with AI-powered document
                analysis and guidance.
              </p>
              <div className="flex gap-4">
                <button className="rounded-lg bg-purple-500 px-6 py-3 font-medium text-white">
                  Get Started
                </button>
                <button className="rounded-lg border border-gray-600 px-6 py-3 font-medium text-white">
                  Learn More
                </button>
              </div>
            </div>

            {/* Mock Features Section */}
            <div
              className={`bg-gray-800 px-6 py-16 ${
                selectedElement === 'features' ? 'ring-2 ring-stitch-accent' : ''
              }`}
              onClick={e => {
                e.stopPropagation()
                onSelectElement('features')
              }}
            >
              <h2 className="mb-12 text-center text-3xl font-bold text-white">Features</h2>
              <div className="grid grid-cols-3 gap-8">
                {[1, 2, 3].map(i => (
                  <div key={i} className="rounded-xl bg-gray-700 p-6">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-purple-500/20">
                      <svg
                        className="h-6 w-6 text-purple-400"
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
                    <h3 className="mb-2 text-lg font-semibold text-white">Feature {i}</h3>
                    <p className="text-sm text-gray-400">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Empty state overlay - shown when no design yet */}
          {false && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-stitch-bg-tertiary">
              <div className="mb-4 rounded-full bg-stitch-surface p-6">
                <svg
                  className="h-12 w-12 text-stitch-text-muted"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                  />
                </svg>
              </div>
              <h3 className="mb-2 text-lg font-medium text-stitch-text">Start designing</h3>
              <p className="mb-6 max-w-sm text-center text-sm text-stitch-text-secondary">
                Describe what you want to build and AI will generate a design for you
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
