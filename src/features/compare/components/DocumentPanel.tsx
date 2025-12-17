import { memo } from 'react'
import type { ContractDocument, TextSegment } from '../types'

interface DocumentPanelProps {
  document: ContractDocument
  type: 'original' | 'modified'
}

export const DocumentPanel = memo(function DocumentPanel({ document, type }: DocumentPanelProps) {
  const isOriginal = type === 'original'

  return (
    <div className="bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark rounded-xl shadow-sm flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-border-light dark:border-border-dark">
        <h2 className="font-bold text-text-primary-light dark:text-text-primary-dark">
          {isOriginal ? 'Bản gốc' : 'Bản đã sửa đổi'}
        </h2>
        <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
          {document.fileName}
        </p>
      </div>

      {/* Content */}
      <div className="flex-1 p-4 space-y-4 overflow-y-auto">
        {document.clauses.map(clause => (
          <div key={clause.id} className="leading-relaxed">
            <span className="font-medium text-text-primary-light dark:text-text-primary-dark">
              {clause.title}:{' '}
            </span>
            {clause.segments.map((segment, idx) => (
              <HighlightedText key={idx} segment={segment} isOriginal={isOriginal} />
            ))}
          </div>
        ))}
      </div>
    </div>
  )
})

interface HighlightedTextProps {
  segment: TextSegment
  isOriginal: boolean
}

const HighlightedText = memo(function HighlightedText({
  segment,
  isOriginal
}: HighlightedTextProps) {
  const { text, changeType } = segment

  if (!changeType) {
    return <span className="text-text-primary-light dark:text-text-primary-dark">{text}</span>
  }

  // For original document: show removed text (strikethrough red)
  // For modified document: show added text (green background)
  if (changeType === 'removed') {
    if (isOriginal) {
      return (
        <span className="bg-red-100 dark:bg-red-900/40 text-red-800 dark:text-red-200 rounded-sm px-1 line-through">
          {text}
        </span>
      )
    }
    return null // Don't show removed text in modified document
  }

  if (changeType === 'added') {
    if (!isOriginal) {
      return (
        <span className="bg-green-100 dark:bg-green-900/40 text-green-800 dark:text-green-200 rounded-sm px-1">
          {text}
        </span>
      )
    }
    return null // Don't show added text in original document
  }

  if (changeType === 'modified') {
    return (
      <span className="bg-yellow-100 dark:bg-yellow-900/40 text-yellow-800 dark:text-yellow-200 rounded-sm px-1">
        {text}
      </span>
    )
  }

  return <span>{text}</span>
})
