import { useSettings } from '../hooks/useSettings'
import { GeneralSection } from './GeneralSection'
import { AccountSection } from './AccountSection'
import { NotificationSection } from './NotificationSection'
import { PrivacySection } from './PrivacySection'

export function SettingsPage() {
  const {
    settings,
    isLoading,
    isSaving,
    message,
    passwordForm,
    setPasswordForm,
    updateGeneralSettings,
    updateAccountSettings,
    changePassword,
    updateNotificationSettings,
    updatePrivacySettings,
    deleteAccount,
    saveAllSettings
  } = useSettings()

  if (isLoading || !settings) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <svg
            className="w-12 h-12 mx-auto mb-4 text-primary animate-spin"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
          <p className="text-text-secondary-light dark:text-text-secondary-dark">Đang tải...</p>
        </div>
      </div>
    )
  }

  return (
    <main className="flex-1 p-8 overflow-y-auto">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-black text-text-primary-light dark:text-text-primary-dark tracking-tight">
            Cài Đặt
          </h1>
          <p className="text-text-secondary-light dark:text-text-secondary-dark mt-1">
            Quản lý cài đặt tài khoản và ứng dụng của bạn.
          </p>
        </div>

        {/* Toast Message */}
        {message && (
          <div
            className={`fixed top-4 right-4 z-50 px-4 py-3 rounded-lg shadow-lg animate-fade-in ${
              message.type === 'success'
                ? 'bg-green-100 dark:bg-green-900/40 text-green-800 dark:text-green-200 border border-green-200 dark:border-green-800'
                : 'bg-red-100 dark:bg-red-900/40 text-red-800 dark:text-red-200 border border-red-200 dark:border-red-800'
            }`}
          >
            <div className="flex items-center gap-2">
              {message.type === 'success' ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              )}
              <span className="font-medium">{message.text}</span>
            </div>
          </div>
        )}

        {/* Sections */}
        <div className="flex flex-col gap-10">
          <GeneralSection settings={settings.general} onUpdate={updateGeneralSettings} />

          <AccountSection
            settings={settings.account}
            passwordForm={passwordForm}
            onUpdateSettings={updateAccountSettings}
            onUpdatePassword={setPasswordForm}
            onChangePassword={changePassword}
          />

          <NotificationSection
            settings={settings.notifications}
            onUpdate={updateNotificationSettings}
          />

          <PrivacySection
            settings={settings.privacy}
            onUpdate={updatePrivacySettings}
            onDeleteAccount={deleteAccount}
          />

          {/* Save Button */}
          <div className="flex justify-end pt-4 border-t border-border-light dark:border-border-dark">
            <button
              onClick={saveAllSettings}
              disabled={isSaving}
              className="flex items-center justify-center gap-2 min-w-[120px] h-10 px-5 rounded-lg bg-primary hover:bg-primary-600 text-white text-sm font-bold transition-colors disabled:opacity-50"
            >
              {isSaving ? (
                <>
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  Đang lưu...
                </>
              ) : (
                'Lưu thay đổi'
              )}
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}
