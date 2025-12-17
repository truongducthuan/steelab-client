import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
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

export const settingsKeys = {
  all: ['settings'] as const,
  user: () => [...settingsKeys.all, 'user'] as const
}

const applyTheme = (theme: Theme) => {
  if (theme === 'dark') {
    document.documentElement.classList.add('dark')
  } else {
    document.documentElement.classList.remove('dark')
  }
}

export function useSettings() {
  const queryClient = useQueryClient()
  const [message, setMessage] = useState<{
    type: 'success' | 'error'
    text: string
  } | null>(null)

  const [passwordForm, setPasswordForm] = useState<PasswordChangeRequest>({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  })

  const showMessage = (type: 'success' | 'error', text: string) => {
    setMessage({ type, text })
    setTimeout(() => setMessage(null), 3000)
  }

  // Query for user settings
  const settingsQuery = useQuery({
    queryKey: settingsKeys.user(),
    queryFn: settingsApi.getSettings
  })

  // Apply theme when settings load
  if (settingsQuery.data?.general.theme) {
    applyTheme(settingsQuery.data.general.theme)
  }

  // Mutation for updating general settings
  const updateGeneralMutation = useMutation({
    mutationFn: (newSettings: Partial<GeneralSettings>) => {
      const current = settingsQuery.data
      if (!current) throw new Error('No settings loaded')
      const updated = { ...current.general, ...newSettings }
      return settingsApi.updateGeneralSettings(updated)
    },
    onMutate: async newSettings => {
      await queryClient.cancelQueries({ queryKey: settingsKeys.user() })
      const previousSettings = queryClient.getQueryData<UserSettings>(settingsKeys.user())

      if (previousSettings) {
        queryClient.setQueryData<UserSettings>(settingsKeys.user(), {
          ...previousSettings,
          general: { ...previousSettings.general, ...newSettings }
        })
      }

      if (newSettings.theme) {
        applyTheme(newSettings.theme)
      }

      return { previousSettings }
    },
    onSuccess: response => {
      showMessage(response.success ? 'success' : 'error', response.message)
    },
    onError: (_, __, context) => {
      if (context?.previousSettings) {
        queryClient.setQueryData(settingsKeys.user(), context.previousSettings)
        applyTheme(context.previousSettings.general.theme)
      }
    }
  })

  // Mutation for updating account settings
  const updateAccountMutation = useMutation({
    mutationFn: (newSettings: Partial<AccountSettings>) => {
      const current = settingsQuery.data
      if (!current) throw new Error('No settings loaded')
      const updated = { ...current.account, ...newSettings }
      return settingsApi.updateAccountSettings(updated)
    },
    onMutate: async newSettings => {
      await queryClient.cancelQueries({ queryKey: settingsKeys.user() })
      const previousSettings = queryClient.getQueryData<UserSettings>(settingsKeys.user())

      if (previousSettings) {
        queryClient.setQueryData<UserSettings>(settingsKeys.user(), {
          ...previousSettings,
          account: { ...previousSettings.account, ...newSettings }
        })
      }

      return { previousSettings }
    },
    onError: (_, __, context) => {
      if (context?.previousSettings) {
        queryClient.setQueryData(settingsKeys.user(), context.previousSettings)
      }
    }
  })

  // Mutation for changing password
  const changePasswordMutation = useMutation({
    mutationFn: () => settingsApi.changePassword(passwordForm),
    onSuccess: response => {
      showMessage(response.success ? 'success' : 'error', response.message)
      if (response.success) {
        setPasswordForm({
          currentPassword: '',
          newPassword: '',
          confirmPassword: ''
        })
      }
    }
  })

  // Mutation for updating notification settings
  const updateNotificationMutation = useMutation({
    mutationFn: ({ key, value }: { key: keyof NotificationSettings; value: boolean }) => {
      const current = settingsQuery.data
      if (!current) throw new Error('No settings loaded')
      const updated = { ...current.notifications, [key]: value }
      return settingsApi.updateNotificationSettings(updated)
    },
    onMutate: async ({ key, value }) => {
      await queryClient.cancelQueries({ queryKey: settingsKeys.user() })
      const previousSettings = queryClient.getQueryData<UserSettings>(settingsKeys.user())

      if (previousSettings) {
        queryClient.setQueryData<UserSettings>(settingsKeys.user(), {
          ...previousSettings,
          notifications: { ...previousSettings.notifications, [key]: value }
        })
      }

      return { previousSettings }
    },
    onSuccess: response => {
      showMessage(response.success ? 'success' : 'error', response.message)
    },
    onError: (_, __, context) => {
      if (context?.previousSettings) {
        queryClient.setQueryData(settingsKeys.user(), context.previousSettings)
      }
    }
  })

  // Mutation for updating privacy settings
  const updatePrivacyMutation = useMutation({
    mutationFn: ({ key, value }: { key: keyof PrivacySettings; value: boolean }) => {
      const current = settingsQuery.data
      if (!current) throw new Error('No settings loaded')
      const updated = { ...current.privacy, [key]: value }
      return settingsApi.updatePrivacySettings(updated)
    },
    onMutate: async ({ key, value }) => {
      await queryClient.cancelQueries({ queryKey: settingsKeys.user() })
      const previousSettings = queryClient.getQueryData<UserSettings>(settingsKeys.user())

      if (previousSettings) {
        queryClient.setQueryData<UserSettings>(settingsKeys.user(), {
          ...previousSettings,
          privacy: { ...previousSettings.privacy, [key]: value }
        })
      }

      return { previousSettings }
    },
    onSuccess: response => {
      showMessage(response.success ? 'success' : 'error', response.message)
    },
    onError: (_, __, context) => {
      if (context?.previousSettings) {
        queryClient.setQueryData(settingsKeys.user(), context.previousSettings)
      }
    }
  })

  // Mutation for deleting account
  const deleteAccountMutation = useMutation({
    mutationFn: settingsApi.deleteAccount,
    onSuccess: response => {
      showMessage(response.success ? 'success' : 'error', response.message)
    }
  })

  // Mutation for saving all settings
  const saveAllMutation = useMutation({
    mutationFn: () => {
      const current = settingsQuery.data
      if (!current) throw new Error('No settings loaded')
      return settingsApi.saveAllSettings(current)
    },
    onSuccess: response => {
      showMessage(response.success ? 'success' : 'error', response.message)
    }
  })

  const updateGeneralSettings = (newSettings: Partial<GeneralSettings>) => {
    updateGeneralMutation.mutate(newSettings)
  }

  const updateAccountSettings = (newSettings: Partial<AccountSettings>) => {
    updateAccountMutation.mutate(newSettings)
  }

  const changePassword = async () => {
    const result = await changePasswordMutation.mutateAsync()
    return result.success
  }

  const updateNotificationSettings = (key: keyof NotificationSettings, value: boolean) => {
    updateNotificationMutation.mutate({ key, value })
  }

  const updatePrivacySettings = (key: keyof PrivacySettings, value: boolean) => {
    updatePrivacyMutation.mutate({ key, value })
  }

  const deleteAccount = async () => {
    const result = await deleteAccountMutation.mutateAsync()
    return result.success
  }

  const saveAllSettings = async () => {
    const result = await saveAllMutation.mutateAsync()
    return result.success
  }

  return {
    settings: settingsQuery.data ?? null,
    isLoading: settingsQuery.isLoading,
    isSaving: saveAllMutation.isPending,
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
