// Application configuration and constants

export const APP_CONFIG = {
  name: 'Steelaw',
  version: '1.0.0',
  description: 'AI Legal Assistant for Vietnamese Companies'
} as const

export const API_CONFIG = {
  baseUrl: import.meta.env.VITE_API_URL || 'http://localhost:3000',
  timeout: 30000
} as const
