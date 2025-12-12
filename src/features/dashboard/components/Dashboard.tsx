import { useSystemInfo } from '../hooks/useSystemInfo'
import { useAppVersion } from '../hooks/useAppVersion'

export function Dashboard() {
  const { data: systemInfo, isLoading: isLoadingSystem } = useSystemInfo()
  const { data: version, isLoading: isLoadingVersion } = useAppVersion()

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Dashboard</h2>
        <p className="mt-1 text-slate-600 dark:text-slate-400">
          Welcome to Steelaw - AI Legal Assistant
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* System Info Card */}
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800">
          <h3 className="text-lg font-medium text-slate-900 dark:text-slate-100">System Info</h3>
          {isLoadingSystem ? (
            <p className="mt-2 text-slate-500">Loading...</p>
          ) : systemInfo?.success ? (
            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-slate-500 dark:text-slate-400">Platform</dt>
                <dd className="font-medium text-slate-900 dark:text-slate-100">
                  {systemInfo.data?.platform}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500 dark:text-slate-400">Architecture</dt>
                <dd className="font-medium text-slate-900 dark:text-slate-100">
                  {systemInfo.data?.arch}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500 dark:text-slate-400">OS Version</dt>
                <dd className="font-medium text-slate-900 dark:text-slate-100">
                  {systemInfo.data?.version}
                </dd>
              </div>
            </dl>
          ) : (
            <p className="mt-2 text-red-500">Error loading system info</p>
          )}
        </div>

        {/* App Version Card */}
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800">
          <h3 className="text-lg font-medium text-slate-900 dark:text-slate-100">App Version</h3>
          {isLoadingVersion ? (
            <p className="mt-2 text-slate-500">Loading...</p>
          ) : version?.success ? (
            <p className="mt-4 text-3xl font-bold text-primary-600 dark:text-primary-400">
              v{version.data}
            </p>
          ) : (
            <p className="mt-2 text-red-500">Error loading version</p>
          )}
        </div>

        {/* Quick Actions Card */}
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800">
          <h3 className="text-lg font-medium text-slate-900 dark:text-slate-100">Quick Actions</h3>
          <div className="mt-4 space-y-2">
            <button className="w-full rounded-md bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700">
              New Document
            </button>
            <button className="w-full rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-700">
              Search Laws
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
