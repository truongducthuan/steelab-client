import { Sidebar } from '@/components/layout/Sidebar'
import { DraftPage } from '@/features/draft/components'

export function DraftLayout() {
  return (
    <div className="flex h-full bg-background-light dark:bg-background-dark">
      <Sidebar />
      <DraftPage />
    </div>
  )
}
