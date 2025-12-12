import { useState } from 'react'
import type { PrivacySettings } from '../types'
import { Toggle } from './Toggle'

interface PrivacySectionProps {
  settings: PrivacySettings
  onUpdate: (key: keyof PrivacySettings, value: boolean) => void
  onDeleteAccount: () => Promise<boolean>
}

export function PrivacySection({ settings, onUpdate, onDeleteAccount }: PrivacySectionProps) {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  const handleDeleteAccount = async () => {
    setIsDeleting(true)
    try {
      const success = await onDeleteAccount()
      if (success) {
        setShowDeleteConfirm(false)
      }
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <section>
      <h2 className="text-xl font-bold text-text-primary-light dark:text-text-primary-dark mb-1">
        Quyền riêng tư
      </h2>
      <p className="text-text-secondary-light dark:text-text-secondary-dark mb-6">
        Quản lý dữ liệu và quyền riêng tư của bạn.
      </p>

      <div className="bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark rounded-xl shadow-sm p-6">
        <div className="flex flex-col gap-6">
          {/* Chat History */}
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="font-medium text-text-primary-light dark:text-text-primary-dark">
                Lịch sử trò chuyện
              </h3>
              <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark max-w-md">
                Cho phép lưu trữ lịch sử trò chuyện để cải thiện chất lượng dịch vụ và cá nhân hóa
                trải nghiệm.
              </p>
            </div>
            <Toggle
              id="chat-history"
              checked={settings.chatHistoryEnabled}
              onChange={checked => onUpdate('chatHistoryEnabled', checked)}
            />
          </div>

          {/* Delete Account */}
          <div className="mt-4 pt-6 border-t border-border-light dark:border-border-dark">
            {!showDeleteConfirm ? (
              <button
                onClick={() => setShowDeleteConfirm(true)}
                className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-bold transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                  />
                </svg>
                Xóa tài khoản
              </button>
            ) : (
              <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
                <h4 className="font-medium text-red-800 dark:text-red-200 mb-2">
                  Bạn có chắc chắn muốn xóa tài khoản?
                </h4>
                <p className="text-sm text-red-600 dark:text-red-300 mb-4">
                  Hành động này không thể hoàn tác. Tất cả dữ liệu của bạn sẽ bị xóa vĩnh viễn.
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={handleDeleteAccount}
                    disabled={isDeleting}
                    className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-bold transition-colors disabled:opacity-50"
                  >
                    {isDeleting ? (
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
                        Đang xử lý...
                      </>
                    ) : (
                      'Xác nhận xóa'
                    )}
                  </button>
                  <button
                    onClick={() => setShowDeleteConfirm(false)}
                    className="px-4 py-2 rounded-lg bg-background-light dark:bg-background-dark text-text-primary-light dark:text-text-primary-dark text-sm font-medium hover:bg-border-light dark:hover:bg-border-dark transition-colors"
                  >
                    Hủy
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
