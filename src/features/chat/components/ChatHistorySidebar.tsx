import type { ChatHistoryGroup } from '../types'

interface ChatHistorySidebarProps {
  groups: ChatHistoryGroup[]
  activeId?: string
  onSelect: (id: string) => void
  onSearch: (query: string) => void
  onNewChat: () => void
  searchQuery: string
  isLoading: boolean
}

export function ChatHistorySidebar({
  groups,
  activeId,
  onSelect,
  onSearch,
  onNewChat,
  searchQuery,
  isLoading
}: ChatHistorySidebarProps) {
  const formatTime = (date: Date) => {
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const hours = Math.floor(diff / (1000 * 60 * 60))

    if (hours < 1) {
      const mins = Math.floor(diff / (1000 * 60))
      return mins < 1 ? 'Vừa xong' : `${mins} phút trước`
    }
    if (hours < 24) {
      return `${hours} giờ trước`
    }
    return date.toLocaleDateString('vi-VN', {
      day: '2-digit',
      month: '2-digit'
    })
  }

  return (
    <aside className="w-80 flex flex-col bg-surface-light dark:bg-surface-dark border-r border-border-light dark:border-border-dark">
      {/* Header */}
      <div className="p-4 border-b border-border-light dark:border-border-dark">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold text-text-primary-light dark:text-text-primary-dark">
            Lịch sử chat
          </h2>
          <button
            onClick={onNewChat}
            className="p-2 rounded-lg bg-primary hover:bg-primary-600 text-white transition-colors"
            title="Cuộc trò chuyện mới"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4v16m8-8H4"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="p-3">
        <div className="relative">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary-light dark:text-text-secondary-dark"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            type="text"
            placeholder="Tìm kiếm cuộc trò chuyện..."
            value={searchQuery}
            onChange={e => onSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg bg-background-light dark:bg-background-dark border border-border-light dark:border-border-dark text-sm text-text-primary-light dark:text-text-primary-dark placeholder:text-text-secondary-light/50 dark:placeholder:text-text-secondary-dark/50 focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto hide-scrollbar">
        {isLoading ? (
          <div className="p-4 space-y-3">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="h-4 bg-border-light dark:bg-border-dark rounded w-3/4 mb-2" />
                <div className="h-3 bg-border-light dark:bg-border-dark rounded w-1/2" />
              </div>
            ))}
          </div>
        ) : groups.length === 0 ? (
          <div className="p-4 text-center text-text-secondary-light dark:text-text-secondary-dark">
            {searchQuery ? 'Không tìm thấy kết quả' : 'Chưa có cuộc trò chuyện nào'}
          </div>
        ) : (
          groups.map(group => (
            <div key={group.label} className="px-3 py-2">
              <h3 className="px-3 py-2 text-xs font-medium text-text-secondary-light dark:text-text-secondary-dark uppercase tracking-wider">
                {group.label}
              </h3>
              <ul className="space-y-1">
                {group.conversations.map(conv => (
                  <li key={conv.id}>
                    <button
                      onClick={() => onSelect(conv.id)}
                      className={`chat-history-item w-full text-left ${activeId === conv.id ? 'active' : ''}`}
                    >
                      <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                        <svg
                          className="w-4 h-4 text-primary"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                          />
                        </svg>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-text-primary-light dark:text-text-primary-dark truncate">
                          {conv.title}
                        </p>
                        <p className="text-xs text-text-secondary-light dark:text-text-secondary-dark truncate mt-0.5">
                          {conv.lastMessage}
                        </p>
                      </div>
                      <span className="flex-shrink-0 text-xs text-text-secondary-light dark:text-text-secondary-dark">
                        {formatTime(conv.timestamp)}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))
        )}
      </div>
    </aside>
  )
}
