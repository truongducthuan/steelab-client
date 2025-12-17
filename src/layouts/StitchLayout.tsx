import { useState } from 'react'
import { Sidebar } from '@/components/stitch/Sidebar'
import { Canvas } from '@/components/stitch/Canvas'
import { PropertiesPanel } from '@/components/stitch/PropertiesPanel'
import { PromptInput } from '@/components/stitch/PromptInput'
import { TopBar } from '@/components/stitch/TopBar'
import { logger } from '@/services/logger'

export function StitchLayout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [rightPanelOpen, setRightPanelOpen] = useState(true)
  const [selectedElement, setSelectedElement] = useState<string | null>(null)
  const [prompt, setPrompt] = useState('')

  const handlePromptSubmit = (text: string) => {
    logger.debug('AI Prompt submitted', 'StitchLayout', { prompt: text })
    // TODO: Implement AI generation logic
  }

  return (
    <div className="flex h-screen flex-col bg-stitch-bg text-stitch-text">
      {/* Top Bar */}
      <TopBar
        onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)}
        onToggleRightPanel={() => setRightPanelOpen(!rightPanelOpen)}
        rightPanelOpen={rightPanelOpen}
      />

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar */}
        <Sidebar collapsed={sidebarCollapsed} onCollapse={setSidebarCollapsed} />

        {/* Center Canvas Area */}
        <div className="flex flex-1 flex-col overflow-hidden">
          <Canvas selectedElement={selectedElement} onSelectElement={setSelectedElement} />

          {/* Bottom Prompt Input */}
          <PromptInput value={prompt} onChange={setPrompt} onSubmit={handlePromptSubmit} />
        </div>

        {/* Right Properties Panel */}
        {rightPanelOpen && (
          <PropertiesPanel
            selectedElement={selectedElement}
            onClose={() => setRightPanelOpen(false)}
          />
        )}
      </div>
    </div>
  )
}
