import { renderHook, waitFor, act } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { useChat, chatKeys } from './useChat'
import { createWrapper } from '@/test/setup'
import { chatApi } from '../api/chatApi'

// Mock the API
vi.mock('../api/chatApi', () => ({
  chatApi: {
    getConversationGroups: vi.fn(),
    getConversation: vi.fn(),
    sendMessage: vi.fn(),
    createConversation: vi.fn(),
    searchConversations: vi.fn()
  }
}))

describe('useChat', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should have correct initial state', () => {
    vi.mocked(chatApi.getConversationGroups).mockResolvedValue([])

    const { result } = renderHook(() => useChat(), {
      wrapper: createWrapper()
    })

    expect(result.current.activeConversation).toBeNull()
    expect(result.current.searchQuery).toBe('')
    expect(result.current.searchResults).toEqual([])
  })

  it('should load conversations on mount', async () => {
    const mockGroups = [
      {
        label: 'Hôm nay',
        conversations: [
          { id: 'conv-1', title: 'Test conversation', lastMessage: 'Hello', timestamp: new Date() }
        ]
      }
    ]
    vi.mocked(chatApi.getConversationGroups).mockResolvedValue(mockGroups)

    const { result } = renderHook(() => useChat(), {
      wrapper: createWrapper()
    })

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false)
    })

    expect(result.current.conversations).toEqual(mockGroups)
  })

  it('should select a conversation', async () => {
    const mockConversation = {
      id: 'conv-1',
      title: 'Test',
      lastMessage: 'Hello',
      timestamp: new Date(),
      messages: []
    }
    vi.mocked(chatApi.getConversationGroups).mockResolvedValue([])
    vi.mocked(chatApi.getConversation).mockResolvedValue(mockConversation)

    const { result } = renderHook(() => useChat(), {
      wrapper: createWrapper()
    })

    act(() => {
      result.current.selectConversation('conv-1')
    })

    await waitFor(() => {
      expect(result.current.activeConversation).not.toBeNull()
    })

    expect(result.current.activeConversation?.id).toBe('conv-1')
    expect(result.current.activeConversation?.isActive).toBe(true)
  })

  it('should create new chat', async () => {
    vi.mocked(chatApi.getConversationGroups).mockResolvedValue([])

    const { result } = renderHook(() => useChat(), {
      wrapper: createWrapper()
    })

    // Set an active conversation first
    const mockConversation = {
      id: 'conv-1',
      title: 'Test',
      lastMessage: 'Hello',
      timestamp: new Date(),
      messages: [],
      isActive: true
    }
    vi.mocked(chatApi.getConversation).mockResolvedValue(mockConversation)

    act(() => {
      result.current.selectConversation('conv-1')
    })

    await waitFor(() => {
      expect(result.current.activeConversation).not.toBeNull()
    })

    // Now create new chat
    act(() => {
      result.current.createNewChat()
    })

    expect(result.current.activeConversation).toBeNull()
  })

  it('should search conversations', async () => {
    const mockResults = [
      { id: 'conv-1', title: 'Test', lastMessage: 'Hello', timestamp: new Date(), messages: [] }
    ]
    vi.mocked(chatApi.getConversationGroups).mockResolvedValue([])
    vi.mocked(chatApi.searchConversations).mockResolvedValue(mockResults)

    const { result } = renderHook(() => useChat(), {
      wrapper: createWrapper()
    })

    act(() => {
      result.current.searchConversations('test')
    })

    expect(result.current.searchQuery).toBe('test')

    await waitFor(() => {
      expect(result.current.searchResults).toEqual(mockResults)
    })
  })

  it('should have correct query keys', () => {
    expect(chatKeys.all).toEqual(['chat'])
    expect(chatKeys.conversations()).toEqual(['chat', 'conversations'])
    expect(chatKeys.conversation('123')).toEqual(['chat', 'conversation', '123'])
    expect(chatKeys.search('test')).toEqual(['chat', 'search', 'test'])
  })
})
