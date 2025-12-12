import { Sidebar } from '@/components/layout/Sidebar'
import { ComparePage } from '@/features/compare/components'

export function CompareLayout() {
  return (
    <div className="flex h-screen bg-background-light dark:bg-background-dark">
      <Sidebar />
      <ComparePage />
    </div>
  )
}
