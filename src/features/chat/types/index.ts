export interface Citation {
  id: string
  title: string
  url: string
  source: string
}

export interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
  citations?: Citation[]
  isTyping?: boolean
}

export interface ChatConversation {
  id: string
  title: string
  lastMessage: string
  timestamp: Date
  messages: Message[]
  isActive?: boolean
}

export interface ChatHistoryGroup {
  label: string
  conversations: ChatConversation[]
}

export type NavigationItem = {
  id: string
  label: string
  icon: string
  path: string
  badge?: number
}

export interface UserProfile {
  id: string
  name: string
  email: string
  avatar?: string
}
