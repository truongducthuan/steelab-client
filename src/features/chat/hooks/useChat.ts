import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import type { ChatConversation, Message, ChatHistoryGroup } from '../types'
import { chatApi } from '../api/chatApi'

export const chatKeys = {
  all: ['chat'] as const,
  conversations: () => [...chatKeys.all, 'conversations'] as const,
  conversation: (id: string) => [...chatKeys.all, 'conversation', id] as const,
  search: (query: string) => [...chatKeys.all, 'search', query] as const
}

export function useChat() {
  const queryClient = useQueryClient()
  const [activeConversation, setActiveConversation] = useState<ChatConversation | null>(null)
  const [searchQuery, setSearchQuery] = useState('')

  // Query for conversation groups
  const conversationsQuery = useQuery({
    queryKey: chatKeys.conversations(),
    queryFn: chatApi.getConversationGroups
  })

  // Query for search results
  const searchResultsQuery = useQuery({
    queryKey: chatKeys.search(searchQuery),
    queryFn: () => chatApi.searchConversations(searchQuery),
    enabled: searchQuery.trim().length > 0
  })

  // Mutation for selecting a conversation
  const selectConversationMutation = useMutation({
    mutationFn: (id: string) => chatApi.getConversation(id),
    onSuccess: conversation => {
      if (conversation) {
        setActiveConversation({ ...conversation, isActive: true })
      }
    }
  })

  // Mutation for sending a message
  const sendMessageMutation = useMutation({
    mutationFn: async ({
      conversationId,
      content
    }: {
      conversationId: string
      content: string
    }) => {
      return chatApi.sendMessage(conversationId, content)
    },
    onSuccess: aiResponse => {
      setActiveConversation(prev =>
        prev
          ? {
              ...prev,
              messages: [...prev.messages, aiResponse],
              lastMessage: aiResponse.content.slice(0, 50)
            }
          : prev
      )
    }
  })

  // Mutation for creating a new conversation
  const createConversationMutation = useMutation({
    mutationFn: (firstMessage: string) => chatApi.createConversation(firstMessage),
    onSuccess: newConv => {
      setActiveConversation(newConv)
      queryClient.invalidateQueries({ queryKey: chatKeys.conversations() })
    }
  })

  const selectConversation = (id: string) => {
    selectConversationMutation.mutate(id)
  }

  const sendMessage = async (content: string) => {
    if (!content.trim()) return

    const userMessage: Message = {
      id: `msg-${Date.now()}`,
      role: 'user',
      content,
      timestamp: new Date()
    }

    // If no active conversation, create one first
    if (!activeConversation) {
      const newConv = await createConversationMutation.mutateAsync(content)
      sendMessageMutation.mutate({ conversationId: newConv.id, content })
      return
    }

    // Add user message immediately (optimistic update)
    setActiveConversation(prev =>
      prev
        ? {
            ...prev,
            messages: [...prev.messages, userMessage],
            lastMessage: content.slice(0, 50)
          }
        : prev
    )

    sendMessageMutation.mutate({ conversationId: activeConversation.id, content })
  }

  const createNewChat = () => {
    setActiveConversation(null)
  }

  const searchConversations = (query: string) => {
    setSearchQuery(query)
  }

  return {
    conversations: conversationsQuery.data ?? ([] as ChatHistoryGroup[]),
    activeConversation,
    isLoading: conversationsQuery.isLoading || selectConversationMutation.isPending,
    isSending: sendMessageMutation.isPending || createConversationMutation.isPending,
    searchQuery,
    searchResults: searchResultsQuery.data ?? [],
    loadConversations: () => queryClient.invalidateQueries({ queryKey: chatKeys.conversations() }),
    selectConversation,
    sendMessage,
    createNewChat,
    searchConversations
  }
}
