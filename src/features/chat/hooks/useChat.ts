import { useState, useCallback } from 'react'
import type { ChatConversation, Message, ChatHistoryGroup } from '../types'
import { chatApi } from '../api/chatApi'

export function useChat() {
  const [conversations, setConversations] = useState<ChatHistoryGroup[]>([])
  const [activeConversation, setActiveConversation] = useState<ChatConversation | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isSending, setIsSending] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState<ChatConversation[]>([])

  const loadConversations = useCallback(async () => {
    setIsLoading(true)
    try {
      const groups = await chatApi.getConversationGroups()
      setConversations(groups)

      // Set first conversation as active if none selected
      if (!activeConversation && groups.length > 0 && groups[0].conversations.length > 0) {
        const firstConv = groups[0].conversations[0]
        const fullConv = await chatApi.getConversation(firstConv.id)
        if (fullConv) {
          setActiveConversation({ ...fullConv, isActive: true })
        }
      }
    } finally {
      setIsLoading(false)
    }
  }, [activeConversation])

  const selectConversation = useCallback(async (id: string) => {
    setIsLoading(true)
    try {
      const conversation = await chatApi.getConversation(id)
      if (conversation) {
        setActiveConversation({ ...conversation, isActive: true })
      }
    } finally {
      setIsLoading(false)
    }
  }, [])

  const sendMessage = useCallback(
    async (content: string) => {
      if (!content.trim()) return

      const userMessage: Message = {
        id: `msg-${Date.now()}`,
        role: 'user',
        content,
        timestamp: new Date()
      }

      // If no active conversation, create one
      if (!activeConversation) {
        const newConv = await chatApi.createConversation(content)
        setActiveConversation(newConv)
        setIsSending(true)

        try {
          const aiResponse = await chatApi.sendMessage(newConv.id, content)
          setActiveConversation(prev =>
            prev
              ? {
                  ...prev,
                  messages: [...prev.messages, aiResponse],
                  lastMessage: aiResponse.content.slice(0, 50)
                }
              : prev
          )
        } finally {
          setIsSending(false)
        }
        return
      }

      // Add user message immediately
      setActiveConversation(prev =>
        prev
          ? {
              ...prev,
              messages: [...prev.messages, userMessage],
              lastMessage: content.slice(0, 50)
            }
          : prev
      )

      setIsSending(true)

      try {
        const aiResponse = await chatApi.sendMessage(activeConversation.id, content)
        setActiveConversation(prev =>
          prev
            ? {
                ...prev,
                messages: [...prev.messages, aiResponse],
                lastMessage: aiResponse.content.slice(0, 50)
              }
            : prev
        )
      } finally {
        setIsSending(false)
      }
    },
    [activeConversation]
  )

  const createNewChat = useCallback(() => {
    setActiveConversation(null)
  }, [])

  const searchConversations = useCallback(async (query: string) => {
    setSearchQuery(query)
    if (!query.trim()) {
      setSearchResults([])
      return
    }

    const results = await chatApi.searchConversations(query)
    setSearchResults(results)
  }, [])

  return {
    conversations,
    activeConversation,
    isLoading,
    isSending,
    searchQuery,
    searchResults,
    loadConversations,
    selectConversation,
    sendMessage,
    createNewChat,
    searchConversations
  }
}
