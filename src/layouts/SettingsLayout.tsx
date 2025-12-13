import { Sidebar } from '@/components/layout/Sidebar'
import { SettingsPage } from '@/features/settings/components'

export function SettingsLayout() {
  return (
    <div className="flex h-full bg-background-light dark:bg-background-dark">
      <Sidebar />
      <SettingsPage />
    </div>
  )
}
