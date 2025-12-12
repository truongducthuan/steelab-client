import { useState, useRef, useEffect } from 'react'
import type { ChatConversation } from '../types'
import { ChatMessage, TypingIndicator } from './ChatMessage'

interface ChatAreaProps {
  conversation: ChatConversation | null
  onSendMessage: (content: string) => void
  isSending: boolean
}

export function ChatArea({ conversation, onSendMessage, isSending }: ChatAreaProps) {
  const [message, setMessage] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [conversation?.messages, isSending])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (message.trim() && !isSending) {
      onSendMessage(message)
      setMessage('')
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto'
      }
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setMessage(e.target.value)
    // Auto-resize textarea
    const textarea = e.target
    textarea.style.height = 'auto'
    textarea.style.height = Math.min(textarea.scrollHeight, 150) + 'px'
  }

  return (
    <main className="flex-1 flex flex-col bg-background-light dark:bg-background-dark">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary-700 flex items-center justify-center text-white">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
            </svg>
          </div>
          <div>
            <h2 className="font-semibold text-text-primary-light dark:text-text-primary-dark">
              {conversation?.title || 'Cuộc trò chuyện mới'}
            </h2>
            <p className="text-xs text-text-secondary-light dark:text-text-secondary-dark">
              Trợ lý pháp luật AI • Sẵn sàng hỗ trợ
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button className="icon-btn" title="Xóa cuộc trò chuyện">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
          </button>
          <button className="icon-btn" title="Thêm tùy chọn">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"
              />
            </svg>
          </button>
        </div>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {!conversation || conversation.messages.length === 0 ? (
          <EmptyState />
        ) : (
          <>
            {conversation.messages.map(msg => (
              <ChatMessage key={msg.id} message={msg} />
            ))}
            {isSending && <TypingIndicator />}
          </>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <footer className="p-4 border-t border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark">
        <form onSubmit={handleSubmit}>
          <div className="flex items-end gap-3 p-2 rounded-xl border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark focus-within:ring-2 focus-within:ring-primary/50">
            <button type="button" className="icon-btn flex-shrink-0 mb-1" title="Đính kèm tệp">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"
                />
              </svg>
            </button>

            <textarea
              ref={textareaRef}
              value={message}
              onChange={handleTextareaChange}
              onKeyDown={handleKeyDown}
              placeholder="Nhập câu hỏi pháp lý của bạn..."
              className="chat-input min-h-[24px] max-h-[150px]"
              rows={1}
              disabled={isSending}
            />

            <button
              type="submit"
              disabled={!message.trim() || isSending}
              className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary hover:bg-primary-600 disabled:bg-primary/50 disabled:cursor-not-allowed text-white flex items-center justify-center transition-colors mb-1"
            >
              {isSending ? (
                <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                  />
                </svg>
              )}
            </button>
          </div>
        </form>

        <p className="mt-2 text-center text-xs text-text-secondary-light dark:text-text-secondary-dark">
          Chat Pháp Lý có thể mắc lỗi. Hãy kiểm tra thông tin quan trọng.
        </p>
      </footer>
    </main>
  )
}

function EmptyState() {
  const suggestions = [
    'Quy định về hợp đồng lao động?',
    'Thủ tục thành lập công ty TNHH?',
    'Mức đóng bảo hiểm xã hội?',
    'Quyền sở hữu trí tuệ là gì?'
  ]

  return (
    <div className="flex-1 flex flex-col items-center justify-center text-center px-4">
      <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-primary-700 flex items-center justify-center text-white mb-6">
        <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
        </svg>
      </div>

      <h2 className="text-2xl font-semibold text-text-primary-light dark:text-text-primary-dark mb-2">
        Xin chào! Tôi là Chat Pháp Lý
      </h2>
      <p className="text-text-secondary-light dark:text-text-secondary-dark mb-8 max-w-md">
        Trợ lý AI chuyên về pháp luật Việt Nam. Hỏi tôi bất cứ điều gì về luật doanh nghiệp, lao
        động, thuế, sở hữu trí tuệ và nhiều hơn nữa.
      </p>

      <div className="grid grid-cols-2 gap-3 max-w-lg">
        {suggestions.map((suggestion, i) => (
          <button
            key={i}
            className="p-4 text-left rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark hover:border-primary hover:bg-primary/5 transition-colors"
          >
            <p className="text-sm text-text-primary-light dark:text-text-primary-dark">
              {suggestion}
            </p>
          </button>
        ))}
      </div>
    </div>
  )
}
