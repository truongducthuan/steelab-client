import { useState, useCallback, useEffect } from 'react'
import type {
  UserSettings,
  GeneralSettings,
  AccountSettings,
  NotificationSettings,
  PrivacySettings,
  PasswordChangeRequest,
  Theme
} from '../types'
import { settingsApi } from '../api/settingsApi'

export function useSettings() {
  const [settings, setSettings] = useState<UserSettings | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [message, setMessage] = useState<{
    type: 'success' | 'error'
    text: string
  } | null>(null)

  // Password form state
  const [passwordForm, setPasswordForm] = useState<PasswordChangeRequest>({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  })

  const loadSettings = useCallback(async () => {
    setIsLoading(true)
    try {
      const data = await settingsApi.getSettings()
      setSettings(data)

      // Apply theme on load
      applyTheme(data.general.theme)
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    loadSettings()
  }, [loadSettings])

  const applyTheme = (theme: Theme) => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }

  const showMessage = (type: 'success' | 'error', text: string) => {
    setMessage({ type, text })
    setTimeout(() => setMessage(null), 3000)
  }

  const updateGeneralSettings = useCallback(
    async (newSettings: Partial<GeneralSettings>) => {
      if (!settings) return

      const updated = { ...settings.general, ...newSettings }
      setSettings(prev => (prev ? { ...prev, general: updated } : prev))

      // Apply theme immediately
      if (newSettings.theme) {
        applyTheme(newSettings.theme)
      }

      const response = await settingsApi.updateGeneralSettings(updated)
      showMessage(response.success ? 'success' : 'error', response.message)
    },
    [settings]
  )

  const updateAccountSettings = useCallback(
    async (newSettings: Partial<AccountSettings>) => {
      if (!settings) return

      const updated = { ...settings.account, ...newSettings }
      setSettings(prev => (prev ? { ...prev, account: updated } : prev))
    },
    [settings]
  )

  const changePassword = useCallback(async () => {
    const response = await settingsApi.changePassword(passwordForm)
    showMessage(response.success ? 'success' : 'error', response.message)

    if (response.success) {
      setPasswordForm({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      })
    }

    return response.success
  }, [passwordForm])

  const updateNotificationSettings = useCallback(
    async (key: keyof NotificationSettings, value: boolean) => {
      if (!settings) return

      const updated = { ...settings.notifications, [key]: value }
      setSettings(prev => (prev ? { ...prev, notifications: updated } : prev))

      const response = await settingsApi.updateNotificationSettings(updated)
      showMessage(response.success ? 'success' : 'error', response.message)
    },
    [settings]
  )

  const updatePrivacySettings = useCallback(
    async (key: keyof PrivacySettings, value: boolean) => {
      if (!settings) return

      const updated = { ...settings.privacy, [key]: value }
      setSettings(prev => (prev ? { ...prev, privacy: updated } : prev))

      const response = await settingsApi.updatePrivacySettings(updated)
      showMessage(response.success ? 'success' : 'error', response.message)
    },
    [settings]
  )

  const deleteAccount = useCallback(async () => {
    const response = await settingsApi.deleteAccount()
    showMessage(response.success ? 'success' : 'error', response.message)
    return response.success
  }, [])

  const saveAllSettings = useCallback(async () => {
    if (!settings) return

    setIsSaving(true)
    try {
      const response = await settingsApi.saveAllSettings(settings)
      showMessage(response.success ? 'success' : 'error', response.message)
      return response.success
    } finally {
      setIsSaving(false)
    }
  }, [settings])

  return {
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
  }
}
