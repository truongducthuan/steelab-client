export type Language = 'vi' | 'en'
export type Theme = 'light' | 'dark'

export interface GeneralSettings {
  language: Language
  theme: Theme
}

export interface AccountSettings {
  email: string
  companyName: string
}

export interface NotificationSettings {
  inAppNotifications: boolean
  emailNotifications: boolean
}

export interface PrivacySettings {
  chatHistoryEnabled: boolean
}

export interface UserSettings {
  general: GeneralSettings
  account: AccountSettings
  notifications: NotificationSettings
  privacy: PrivacySettings
}

export interface PasswordChangeRequest {
  currentPassword: string
  newPassword: string
  confirmPassword: string
}

export interface SettingsUpdateResponse {
  success: boolean
  message: string
}
