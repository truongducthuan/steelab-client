import type { UserSettings } from '../types'

export const mockUserSettings: UserSettings = {
  general: {
    language: 'vi',
    theme: 'light'
  },
  account: {
    email: 'doanhnghiep@sme.com',
    companyName: 'Công ty TNHH SME Việt Nam'
  },
  notifications: {
    inAppNotifications: true,
    emailNotifications: false
  },
  privacy: {
    chatHistoryEnabled: true
  }
}

export const languageOptions = [
  { value: 'vi', label: 'Tiếng Việt' },
  { value: 'en', label: 'English' }
]

export const themeOptions = [
  { value: 'light', label: 'Sáng', icon: 'light_mode' },
  { value: 'dark', label: 'Tối', icon: 'dark_mode' }
]
