import type { NotificationSettings } from '../types'
import { Toggle } from './Toggle'

interface NotificationSectionProps {
  settings: NotificationSettings
  onUpdate: (key: keyof NotificationSettings, value: boolean) => void
}

export function NotificationSection({ settings, onUpdate }: NotificationSectionProps) {
  return (
    <section>
      <h2 className="text-xl font-bold text-text-primary-light dark:text-text-primary-dark mb-1">
        Thông báo
      </h2>
      <p className="text-text-secondary-light dark:text-text-secondary-dark mb-6">
        Chọn cách bạn nhận thông báo.
      </p>

      <div className="bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark rounded-xl shadow-sm">
        {/* In-App Notifications */}
        <div className="p-6 border-b border-border-light dark:border-border-dark flex items-center justify-between">
          <div>
            <h3 className="font-medium text-text-primary-light dark:text-text-primary-dark">
              Thông báo trong ứng dụng
            </h3>
            <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
              Nhận thông báo về các cập nhật quan trọng.
            </p>
          </div>
          <Toggle
            id="in-app-notifications"
            checked={settings.inAppNotifications}
            onChange={checked => onUpdate('inAppNotifications', checked)}
          />
        </div>

        {/* Email Notifications */}
        <div className="p-6 flex items-center justify-between">
          <div>
            <h3 className="font-medium text-text-primary-light dark:text-text-primary-dark">
              Thông báo qua Email
            </h3>
            <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
              Nhận bản tin, cập nhật sản phẩm và ưu đãi.
            </p>
          </div>
          <Toggle
            id="email-notifications"
            checked={settings.emailNotifications}
            onChange={checked => onUpdate('emailNotifications', checked)}
          />
        </div>
      </div>
    </section>
  )
}
