import { Sidebar } from '@/components/layout/Sidebar'
import { ComparePage } from '@/features/compare/components'

export function CompareLayout() {
  return (
    <div className="flex h-full bg-background-light dark:bg-background-dark">
      <Sidebar />
      <ComparePage />
    </div>
  )
}
