import type { ChatConversation, Message, ChatHistoryGroup } from '../types'
import { mockConversations, getChatHistoryGroups } from '../data/mockData'

// Simulated delay for API calls
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

export const chatApi = {
  // Get all conversations grouped by date
  async getConversationGroups(): Promise<ChatHistoryGroup[]> {
    await delay(300)
    return getChatHistoryGroups()
  },

  // Get a single conversation by ID
  async getConversation(id: string): Promise<ChatConversation | null> {
    await delay(200)
    return mockConversations.find(c => c.id === id) || null
  },

  // Send a message and get AI response
  async sendMessage() // conversationId: string,
  // content: string
  : Promise<Message> {
    await delay(1500) // Simulate AI thinking time

    const aiResponses = [
      {
        content: `Cảm ơn bạn đã hỏi. Dựa trên quy định pháp luật Việt Nam hiện hành, tôi có thể cung cấp thông tin như sau:

Theo các văn bản quy phạm pháp luật liên quan, vấn đề bạn đề cập được quy định cụ thể trong các điều luật tương ứng. Bạn cần lưu ý một số điểm quan trọng:

1. **Thủ tục pháp lý:** Cần tuân thủ đúng quy trình theo quy định
2. **Thời hạn:** Chú ý các mốc thời gian quan trọng
3. **Hồ sơ:** Chuẩn bị đầy đủ giấy tờ theo yêu cầu

Bạn có cần tôi làm rõ thêm điểm nào không?`,
        citations: [
          {
            id: `c-${Date.now()}`,
            title: 'Văn bản pháp luật liên quan',
            url: '#',
            source: 'Cơ sở dữ liệu pháp luật'
          }
        ]
      },
      {
        content: `Đây là một câu hỏi hay. Theo quy định hiện hành:

## Quy định chung
Pháp luật Việt Nam quy định rõ ràng về vấn đề này trong các văn bản pháp quy có liên quan.

## Các điểm cần lưu ý
- Đảm bảo tuân thủ quy định pháp luật
- Chuẩn bị hồ sơ đầy đủ
- Nộp hồ sơ đúng nơi, đúng thời hạn

Nếu bạn cần hỗ trợ thêm về thủ tục cụ thể, hãy cho tôi biết!`,
        citations: [
          {
            id: `c-${Date.now()}`,
            title: 'Quy định pháp luật',
            url: '#',
            source: 'Hệ thống pháp luật Việt Nam'
          }
        ]
      }
    ]

    const randomResponse = aiResponses[Math.floor(Math.random() * aiResponses.length)]

    return {
      id: `msg-${Date.now()}`,
      role: 'assistant',
      content: randomResponse.content,
      timestamp: new Date(),
      citations: randomResponse.citations
    }
  },

  // Create a new conversation
  async createConversation(firstMessage: string): Promise<ChatConversation> {
    await delay(300)

    const newConversation: ChatConversation = {
      id: `conv-${Date.now()}`,
      title: firstMessage.slice(0, 50) + (firstMessage.length > 50 ? '...' : ''),
      lastMessage: firstMessage,
      timestamp: new Date(),
      messages: [
        {
          id: `msg-${Date.now()}`,
          role: 'user',
          content: firstMessage,
          timestamp: new Date()
        }
      ]
    }

    return newConversation
  },

  // Search conversations
  async searchConversations(query: string): Promise<ChatConversation[]> {
    await delay(200)
    const lowerQuery = query.toLowerCase()
    return mockConversations.filter(
      c =>
        c.title.toLowerCase().includes(lowerQuery) ||
        c.messages.some(m => m.content.toLowerCase().includes(lowerQuery))
    )
  }
}
