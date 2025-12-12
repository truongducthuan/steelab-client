import type { AccountSettings, PasswordChangeRequest } from '../types'

interface AccountSectionProps {
  settings: AccountSettings
  passwordForm: PasswordChangeRequest
  onUpdateSettings: (settings: Partial<AccountSettings>) => void
  onUpdatePassword: (form: PasswordChangeRequest) => void
  onChangePassword: () => void
}

export function AccountSection({
  settings,
  passwordForm,
  onUpdateSettings,
  onUpdatePassword,
  onChangePassword
}: AccountSectionProps) {
  return (
    <section>
      <h2 className="text-xl font-bold text-text-primary-light dark:text-text-primary-dark mb-1">
        Tài khoản
      </h2>
      <p className="text-text-secondary-light dark:text-text-secondary-dark mb-6">
        Cập nhật thông tin và mật khẩu tài khoản của bạn.
      </p>

      <div className="bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark rounded-xl shadow-sm p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
          {/* Email */}
          <div>
            <label
              className="block text-sm font-medium text-text-primary-light dark:text-text-primary-dark mb-1"
              htmlFor="email"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              value={settings.email}
              onChange={e => onUpdateSettings({ email: e.target.value })}
              className="w-full rounded-lg border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark text-text-primary-light dark:text-text-primary-dark shadow-sm focus:border-primary focus:ring-primary px-3 py-2"
            />
          </div>

          {/* Company Name */}
          <div>
            <label
              className="block text-sm font-medium text-text-primary-light dark:text-text-primary-dark mb-1"
              htmlFor="company-name"
            >
              Tên công ty
            </label>
            <input
              type="text"
              id="company-name"
              value={settings.companyName}
              onChange={e => onUpdateSettings({ companyName: e.target.value })}
              className="w-full rounded-lg border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark text-text-primary-light dark:text-text-primary-dark shadow-sm focus:border-primary focus:ring-primary px-3 py-2"
            />
          </div>

          {/* Change Password Section */}
          <div className="md:col-span-2">
            <label
              className="block text-sm font-medium text-text-primary-light dark:text-text-primary-dark mb-1"
              htmlFor="current-password"
            >
              Đổi mật khẩu
            </label>
            <input
              type="password"
              id="current-password"
              placeholder="Mật khẩu hiện tại"
              value={passwordForm.currentPassword}
              onChange={e =>
                onUpdatePassword({
                  ...passwordForm,
                  currentPassword: e.target.value
                })
              }
              className="w-full rounded-lg border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark text-text-primary-light dark:text-text-primary-dark shadow-sm focus:border-primary focus:ring-primary px-3 py-2"
            />
          </div>

          <div>
            <input
              type="password"
              id="new-password"
              placeholder="Mật khẩu mới"
              value={passwordForm.newPassword}
              onChange={e =>
                onUpdatePassword({
                  ...passwordForm,
                  newPassword: e.target.value
                })
              }
              className="w-full rounded-lg border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark text-text-primary-light dark:text-text-primary-dark shadow-sm focus:border-primary focus:ring-primary px-3 py-2"
            />
          </div>

          <div>
            <input
              type="password"
              id="confirm-password"
              placeholder="Xác nhận mật khẩu mới"
              value={passwordForm.confirmPassword}
              onChange={e =>
                onUpdatePassword({
                  ...passwordForm,
                  confirmPassword: e.target.value
                })
              }
              className="w-full rounded-lg border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark text-text-primary-light dark:text-text-primary-dark shadow-sm focus:border-primary focus:ring-primary px-3 py-2"
            />
          </div>

          {/* Change Password Button */}
          {(passwordForm.currentPassword ||
            passwordForm.newPassword ||
            passwordForm.confirmPassword) && (
            <div className="md:col-span-2">
              <button
                onClick={onChangePassword}
                className="px-4 py-2 rounded-lg bg-primary hover:bg-primary-600 text-white text-sm font-medium transition-colors"
              >
                Đổi mật khẩu
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
