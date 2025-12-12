import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ChatLayout } from '@/layouts/ChatLayout'
import { CompareLayout } from '@/layouts/CompareLayout'
import { SettingsLayout } from '@/layouts/SettingsLayout'
import { DraftLayout } from '@/layouts/DraftLayout'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ChatLayout />} />
        <Route path="/draft" element={<DraftLayout />} />
        <Route path="/compare" element={<CompareLayout />} />
        <Route path="/settings" element={<SettingsLayout />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
