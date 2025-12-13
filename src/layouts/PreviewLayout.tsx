import { Sidebar } from '@/components/layout/Sidebar'
import { PreviewPage } from '@/features/preview/components'

export function PreviewLayout() {
  return (
    <div className="flex h-full bg-background-light dark:bg-background-dark">
      <Sidebar />
      <PreviewPage />
    </div>
  )
}
