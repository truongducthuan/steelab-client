import { memo } from 'react'
import type { Message } from '../types'

interface ChatMessageProps {
  message: Message
}

export const ChatMessage = memo(function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === 'user'

  return (
    <div className={`flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'} animate-fade-in`}>
      {/* Avatar */}
      <div
        className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
          isUser
            ? 'bg-primary/20 text-primary'
            : 'bg-gradient-to-br from-primary to-primary-700 text-white'
        }`}
      >
        {isUser ? (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
            />
          </svg>
        ) : (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
          </svg>
        )}
      </div>

      {/* Message Content */}
      <div className={`flex-1 max-w-[80%] ${isUser ? 'flex flex-col items-end' : ''}`}>
        <div className={`px-4 py-3 ${isUser ? 'message-user' : 'message-ai'}`}>
          <div
            className={`text-sm leading-relaxed ${
              isUser ? 'text-white' : 'text-text-primary-light dark:text-text-primary-dark'
            }`}
          >
            <MessageContent content={message.content} isUser={isUser} />
          </div>
        </div>

        {/* Citations */}
        {message.citations && message.citations.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-2">
            {message.citations.map(citation => (
              <a key={citation.id} href={citation.url} className="citation-link">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                <span>{citation.title}</span>
              </a>
            ))}
          </div>
        )}

        {/* Timestamp */}
        <p
          className={`mt-1 text-xs text-text-secondary-light dark:text-text-secondary-dark ${
            isUser ? 'text-right' : 'text-left'
          }`}
        >
          {message.timestamp.toLocaleTimeString('vi-VN', {
            hour: '2-digit',
            minute: '2-digit'
          })}
        </p>
      </div>
    </div>
  )
})

const MessageContent = memo(function MessageContent({
  content,
  isUser
}: {
  content: string
  isUser: boolean
}) {
  // Simple markdown-like parsing
  const lines = content.split('\n')

  return (
    <div className="space-y-2">
      {lines.map((line, i) => {
        // Headers
        if (line.startsWith('## ')) {
          return (
            <h3
              key={i}
              className={`font-semibold text-base mt-3 first:mt-0 ${
                isUser ? 'text-white' : 'text-text-primary-light dark:text-text-primary-dark'
              }`}
            >
              {line.slice(3)}
            </h3>
          )
        }

        // Bold text handling
        if (line.includes('**')) {
          const parts = line.split(/\*\*(.*?)\*\*/g)
          return (
            <p key={i}>
              {parts.map((part, j) => (j % 2 === 1 ? <strong key={j}>{part}</strong> : part))}
            </p>
          )
        }

        // List items
        if (line.startsWith('- ')) {
          return (
            <div key={i} className="flex gap-2">
              <span className="text-primary">•</span>
              <span>{line.slice(2)}</span>
            </div>
          )
        }

        // Numbered list
        if (/^\d+\.\s/.test(line)) {
          const match = line.match(/^(\d+)\.\s(.*)/)
          if (match) {
            return (
              <div key={i} className="flex gap-2">
                <span className="text-primary font-medium">{match[1]}.</span>
                <span>{parseInlineMarkdown(match[2])}</span>
              </div>
            )
          }
        }

        // Table detection (simple)
        if (line.startsWith('|') && line.endsWith('|')) {
          return null // Tables handled separately
        }

        // Empty line
        if (!line.trim()) {
          return <div key={i} className="h-2" />
        }

        // Regular paragraph
        return <p key={i}>{parseInlineMarkdown(line)}</p>
      })}
    </div>
  )
})

function parseInlineMarkdown(text: string): React.ReactNode {
  // Handle bold
  if (text.includes('**')) {
    const parts = text.split(/\*\*(.*?)\*\*/g)
    return <>{parts.map((part, i) => (i % 2 === 1 ? <strong key={i}>{part}</strong> : part))}</>
  }
  return text
}

export function TypingIndicator() {
  return (
    <div className="flex gap-3 animate-fade-in">
      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-primary to-primary-700 flex items-center justify-center text-white">
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
        </svg>
      </div>
      <div className="message-ai px-4 py-3">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 bg-primary rounded-full typing-dot" />
          <span className="w-2 h-2 bg-primary rounded-full typing-dot" />
          <span className="w-2 h-2 bg-primary rounded-full typing-dot" />
        </div>
      </div>
    </div>
  )
}
