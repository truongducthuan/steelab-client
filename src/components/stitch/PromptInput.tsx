import { useState, useRef, useEffect } from 'react'

interface PromptInputProps {
  value: string
  onChange: (value: string) => void
  onSubmit: (value: string) => void
}

export function PromptInput({ value, onChange, onSubmit }: PromptInputProps) {
  const [isFocused, setIsFocused] = useState(false)
  const [isGenerating, setIsGenerating] = useState(false)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const handleSubmit = () => {
    if (!value.trim() || isGenerating) return

    setIsGenerating(true)
    onSubmit(value)

    // Simulate AI generation
    setTimeout(() => {
      setIsGenerating(false)
      onChange('')
    }, 2000)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`
    }
  }, [value])

  const suggestions = [
    'Create a landing page for a legal AI assistant',
    'Design a dashboard with analytics charts',
    'Build a document search interface',
    'Make a pricing table with 3 tiers'
  ]

  return (
    <div className="border-t border-stitch-border bg-stitch-bg-secondary p-4">
      <div
        className={`relative rounded-xl border transition-all ${
          isFocused
            ? 'border-stitch-accent bg-stitch-bg-tertiary shadow-lg shadow-stitch-accent/10'
            : 'border-stitch-border bg-stitch-bg-tertiary'
        }`}
      >
        {/* Prompt suggestions */}
        {!value && !isFocused && (
          <div className="flex flex-wrap gap-2 px-4 pt-3">
            {suggestions.map((suggestion, index) => (
              <button
                key={index}
                onClick={() => onChange(suggestion)}
                className="rounded-full border border-stitch-border bg-stitch-surface px-3 py-1 text-xs text-stitch-text-secondary transition-colors hover:border-stitch-border-light hover:text-stitch-text"
              >
                {suggestion}
              </button>
            ))}
          </div>
        )}

        {/* Input area */}
        <div className="flex items-end gap-3 p-3">
          {/* AI icon */}
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-stitch-accent/20">
            <svg
              className={`h-5 w-5 text-stitch-accent ${isGenerating ? 'animate-pulse' : ''}`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 10V3L4 14h7v7l9-11h-7z"
              />
            </svg>
          </div>

          {/* Textarea */}
          <textarea
            ref={textareaRef}
            value={value}
            onChange={e => onChange(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            onKeyDown={handleKeyDown}
            placeholder="Describe what you want to design..."
            rows={1}
            disabled={isGenerating}
            className="max-h-[120px] min-h-[40px] flex-1 resize-none bg-transparent py-2 text-sm text-stitch-text placeholder-stitch-text-muted focus:outline-none disabled:opacity-50"
          />

          {/* Action buttons */}
          <div className="flex shrink-0 items-center gap-2">
            {/* Attachment button */}
            <button
              className="rounded-lg p-2 text-stitch-text-secondary transition-colors hover:bg-stitch-surface hover:text-stitch-text"
              title="Attach image"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"
                />
              </svg>
            </button>

            {/* Submit button */}
            <button
              onClick={handleSubmit}
              disabled={!value.trim() || isGenerating}
              className={`flex h-10 w-10 items-center justify-center rounded-lg transition-all ${
                value.trim() && !isGenerating
                  ? 'bg-stitch-accent text-white hover:bg-stitch-accent-hover'
                  : 'bg-stitch-surface text-stitch-text-muted'
              }`}
            >
              {isGenerating ? (
                <svg className="h-5 w-5 animate-spin" fill="none" viewBox="0 0 24 24">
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
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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
        </div>

        {/* Generating indicator */}
        {isGenerating && (
          <div className="border-t border-stitch-border px-4 py-2">
            <div className="flex items-center gap-2 text-xs text-stitch-accent">
              <div className="flex gap-1">
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-stitch-accent [animation-delay:-0.3s]"></span>
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-stitch-accent [animation-delay:-0.15s]"></span>
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-stitch-accent"></span>
              </div>
              <span>Generating design...</span>
            </div>
          </div>
        )}
      </div>

      {/* Keyboard shortcut hint */}
      <div className="mt-2 flex items-center justify-between text-xs text-stitch-text-muted">
        <span>Press Enter to generate, Shift+Enter for new line</span>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1">
            <kbd className="rounded bg-stitch-surface px-1.5 py-0.5 text-[10px]">⌘</kbd>
            <kbd className="rounded bg-stitch-surface px-1.5 py-0.5 text-[10px]">K</kbd>
            <span className="ml-1">Commands</span>
          </span>
        </div>
      </div>
    </div>
  )
}
