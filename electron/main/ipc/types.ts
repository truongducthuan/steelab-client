/**
 * Type-safe IPC channel definitions
 * Ensures autocomplete and prevents runtime errors
 */

// Response wrapper for all IPC calls
export interface IpcResponse<T> {
  success: boolean
  data?: T
  error?: string
}

// Define all IPC channels and their return types
export interface IpcChannels {
  'app:getVersion': string
  'app:ping': string
  'system:getInfo': {
    platform: NodeJS.Platform
    arch: string
    version: string
    hostname: string
  }
}

// Type helper for channel names
export type IpcChannelName = keyof IpcChannels

// Type helper for getting return type of a channel
export type IpcChannelReturn<T extends IpcChannelName> = IpcChannels[T]
