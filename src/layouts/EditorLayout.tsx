import { Sidebar } from '@/components/layout/Sidebar'
import { EditorPage } from '@/features/editor/components'

export function EditorLayout() {
  return (
    <div className="flex h-full bg-background-light dark:bg-background-dark">
      <Sidebar />
      <EditorPage />
    </div>
  )
}
