import '@testing-library/jest-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactNode } from 'react'

// Mock window.electron for tests
Object.defineProperty(window, 'electron', {
  value: {
    getVersion: () => Promise.resolve('1.0.0'),
    getSystemInfo: () =>
      Promise.resolve({
        platform: 'darwin',
        arch: 'x64',
        nodeVersion: '20.0.0',
        electronVersion: '31.0.0'
      }),
    ping: () => Promise.resolve('pong')
  }
})

// Mock import.meta.env
Object.defineProperty(import.meta, 'env', {
  value: {
    DEV: true,
    PROD: false,
    MODE: 'test'
  }
})

// Create a fresh QueryClient for each test
export function createTestQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
        gcTime: 0
      },
      mutations: {
        retry: false
      }
    }
  })
}

// Wrapper component for testing hooks that use React Query
export function createWrapper() {
  const queryClient = createTestQueryClient()
  return function Wrapper({ children }: { children: ReactNode }) {
    return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  }
}
