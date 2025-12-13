import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Header } from '@/components/layout/Header'
import { ChatLayout } from '@/layouts/ChatLayout'
import { CompareLayout } from '@/layouts/CompareLayout'
import { SettingsLayout } from '@/layouts/SettingsLayout'
import { DraftLayout } from '@/layouts/DraftLayout'
import { EditorLayout } from '@/layouts/EditorLayout'
import { PreviewLayout } from '@/layouts/PreviewLayout'

function App() {
  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <Header />
      <div className="flex-1 overflow-hidden">
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<ChatLayout />} />
            <Route path="/draft" element={<DraftLayout />} />
            <Route path="/editor" element={<EditorLayout />} />
            <Route path="/preview" element={<PreviewLayout />} />
            <Route path="/compare" element={<CompareLayout />} />
            <Route path="/settings" element={<SettingsLayout />} />
          </Routes>
        </BrowserRouter>
      </div>
    </div>
  )
}

export default App
