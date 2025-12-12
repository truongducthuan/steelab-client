import type {
  UserSettings,
  GeneralSettings,
  AccountSettings,
  NotificationSettings,
  PrivacySettings,
  PasswordChangeRequest,
  SettingsUpdateResponse
} from '../types'
import { mockUserSettings } from '../data/mockData'

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

// Store settings in memory for demo
let currentSettings: UserSettings = { ...mockUserSettings }

export const settingsApi = {
  // Get all settings
  async getSettings(): Promise<UserSettings> {
    await delay(300)
    return { ...currentSettings }
  },

  // Update general settings
  async updateGeneralSettings(settings: GeneralSettings): Promise<SettingsUpdateResponse> {
    await delay(400)
    currentSettings.general = { ...settings }
    return {
      success: true,
      message: 'Cài đặt chung đã được cập nhật'
    }
  },

  // Update account settings
  async updateAccountSettings(settings: AccountSettings): Promise<SettingsUpdateResponse> {
    await delay(400)
    currentSettings.account = { ...settings }
    return {
      success: true,
      message: 'Thông tin tài khoản đã được cập nhật'
    }
  },

  // Change password
  async changePassword(request: PasswordChangeRequest): Promise<SettingsUpdateResponse> {
    await delay(600)

    // Validate passwords match
    if (request.newPassword !== request.confirmPassword) {
      return {
        success: false,
        message: 'Mật khẩu xác nhận không khớp'
      }
    }

    // Validate password length
    if (request.newPassword.length < 8) {
      return {
        success: false,
        message: 'Mật khẩu mới phải có ít nhất 8 ký tự'
      }
    }

    // Simulate password change
    return {
      success: true,
      message: 'Mật khẩu đã được thay đổi thành công'
    }
  },

  // Update notification settings
  async updateNotificationSettings(
    settings: NotificationSettings
  ): Promise<SettingsUpdateResponse> {
    await delay(300)
    currentSettings.notifications = { ...settings }
    return {
      success: true,
      message: 'Cài đặt thông báo đã được cập nhật'
    }
  },

  // Update privacy settings
  async updatePrivacySettings(settings: PrivacySettings): Promise<SettingsUpdateResponse> {
    await delay(300)
    currentSettings.privacy = { ...settings }
    return {
      success: true,
      message: 'Cài đặt quyền riêng tư đã được cập nhật'
    }
  },

  // Delete account
  async deleteAccount(): Promise<SettingsUpdateResponse> {
    await delay(1000)
    return {
      success: true,
      message: 'Yêu cầu xóa tài khoản đã được gửi. Chúng tôi sẽ liên hệ với bạn trong 24 giờ.'
    }
  },

  // Save all settings
  async saveAllSettings(settings: UserSettings): Promise<SettingsUpdateResponse> {
    await delay(500)
    currentSettings = { ...settings }
    return {
      success: true,
      message: 'Tất cả cài đặt đã được lưu thành công'
    }
  }
}
