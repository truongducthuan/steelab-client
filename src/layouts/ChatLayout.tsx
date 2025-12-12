import { useEffect } from 'react'
import { Sidebar } from '@/components/layout/Sidebar'
import { ChatHistorySidebar } from '@/features/chat/components/ChatHistorySidebar'
import { ChatArea } from '@/features/chat/components/ChatArea'
import { useChat } from '@/features/chat/hooks/useChat'

export function ChatLayout() {
  const {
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
  } = useChat()

  useEffect(() => {
    loadConversations()
  }, [loadConversations])

  return (
    <div className="flex h-screen bg-background-light dark:bg-background-dark">
      {/* Left Sidebar - Navigation */}
      <Sidebar />

      {/* Middle Sidebar - Chat History */}
      <ChatHistorySidebar
        groups={
          searchQuery
            ? [{ label: 'Kết quả tìm kiếm', conversations: searchResults }]
            : conversations
        }
        activeId={activeConversation?.id}
        onSelect={selectConversation}
        onSearch={searchConversations}
        onNewChat={createNewChat}
        searchQuery={searchQuery}
        isLoading={isLoading}
      />

      {/* Main Chat Area */}
      <ChatArea
        conversation={activeConversation}
        onSendMessage={sendMessage}
        isSending={isSending}
      />
    </div>
  )
}
