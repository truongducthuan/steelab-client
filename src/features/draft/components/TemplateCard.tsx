import { memo } from 'react'
import type { ContractTemplate } from '../types'

interface TemplateCardProps {
  template: ContractTemplate
  onClick: (template: ContractTemplate) => void
}

export const TemplateCard = memo(function TemplateCard({ template, onClick }: TemplateCardProps) {
  return (
    <div
      onClick={() => onClick(template)}
      className="flex flex-col gap-3 p-4 rounded-xl bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark hover:shadow-lg hover:border-primary/30 dark:hover:border-primary/50 transition-all cursor-pointer group"
    >
      {/* Icon */}
      <div
        className={`w-full aspect-[4/3] rounded-lg ${template.color} bg-opacity-10 dark:bg-opacity-20 flex items-center justify-center`}
      >
        <TemplateIcon
          name={template.icon}
          className={`w-16 h-16 ${template.color.replace('bg-', 'text-')} opacity-80`}
        />
      </div>

      {/* Content */}
      <div>
        <p className="text-text-primary-light dark:text-text-primary-dark text-base font-medium leading-normal group-hover:text-primary transition-colors">
          {template.name}
        </p>
        <p className="text-text-secondary-light dark:text-text-secondary-dark text-sm font-normal leading-normal mt-1">
          {template.description}
        </p>
      </div>

      {/* Usage count */}
      <div className="flex items-center gap-1 text-xs text-text-secondary-light dark:text-text-secondary-dark">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
        <span>{template.usageCount.toLocaleString()} lượt sử dụng</span>
      </div>
    </div>
  )
})

const TemplateIcon = memo(function TemplateIcon({
  name,
  className
}: {
  name: string
  className?: string
}) {
  const icons: Record<string, React.ReactNode> = {
    work: (
      <svg className={className} fill="currentColor" viewBox="0 0 24 24">
        <path d="M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-6 0h-4V4h4v2z" />
      </svg>
    ),
    shopping_cart: (
      <svg className={className} fill="currentColor" viewBox="0 0 24 24">
        <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z" />
      </svg>
    ),
    handshake: (
      <svg className={className} fill="currentColor" viewBox="0 0 24 24">
        <path d="M12.22 19.85c-.18.18-.5.21-.71 0-.18-.18-.21-.5 0-.71l3.54-3.54c.18-.18.5-.21.71 0 .18.18.21.5 0 .71l-3.54 3.54zm3.54-3.54l-.35-.35 2.12-2.12c.39-.39.39-1.02 0-1.41l-1.41-1.41c-.39-.39-1.02-.39-1.41 0l-4.95 4.95c-.39.39-.39 1.02 0 1.41l1.41 1.41c.39.39 1.02.39 1.41 0l3.18-3.48zm-7.78 3.54c-.18.18-.5.21-.71 0-.18-.18-.21-.5 0-.71l3.54-3.54c.18-.18.5-.21.71 0 .18.18.21.5 0 .71l-3.54 3.54z" />
      </svg>
    ),
    home: (
      <svg className={className} fill="currentColor" viewBox="0 0 24 24">
        <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
      </svg>
    ),
    groups: (
      <svg className={className} fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 12.75c1.63 0 3.07.39 4.24.9 1.08.48 1.76 1.56 1.76 2.73V18H6v-1.61c0-1.18.68-2.26 1.76-2.73 1.17-.52 2.61-.91 4.24-.91zM4 13c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm1.13 1.1c-.37-.06-.74-.1-1.13-.1-.99 0-1.93.21-2.78.58C.48 14.9 0 15.62 0 16.43V18h4.5v-1.61c0-.83.23-1.61.63-2.29zM20 13c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm4 3.43c0-.81-.48-1.53-1.22-1.85-.85-.37-1.79-.58-2.78-.58-.39 0-.76.04-1.13.1.4.68.63 1.46.63 2.29V18H24v-1.57zM12 6c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3z" />
      </svg>
    ),
    note_alt: (
      <svg className={className} fill="currentColor" viewBox="0 0 24 24">
        <path d="M19 3h-4.18C14.4 1.84 13.3 1 12 1s-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7-.25c.41 0 .75.34.75.75s-.34.75-.75.75-.75-.34-.75-.75.34-.75.75-.75zM9.1 17H7v-2.14l5.96-5.96 2.12 2.12L9.1 17zm8.1-8.09l-1.41 1.41-2.13-2.12 1.41-1.41c.2-.2.51-.2.71 0l1.42 1.42c.2.19.2.51 0 .7z" />
      </svg>
    ),
    lock: (
      <svg className={className} fill="currentColor" viewBox="0 0 24 24">
        <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" />
      </svg>
    ),
    construction: (
      <svg className={className} fill="currentColor" viewBox="0 0 24 24">
        <path d="M13.7826 15.1719L19.1421 20.5294C19.5326 20.9199 20.1658 20.9199 20.5563 20.5294C20.9468 20.1389 20.9468 19.5057 20.5563 19.1152L15.1968 13.7577M13.7826 15.1719L15.1968 13.7577M13.7826 15.1719L8.42315 20.5294C8.03262 20.9199 7.39946 20.9199 7.00893 20.5294C6.61841 20.1389 6.61841 19.5057 7.00893 19.1152L12.3684 13.7577M15.1968 13.7577L12.3684 13.7577M12.3684 13.7577L10.9542 15.1719M12.3684 13.7577V3.5C12.3684 2.94772 11.9207 2.5 11.3684 2.5H4C3.44772 2.5 3 2.94772 3 3.5V10.5C3 11.0523 3.44772 11.5 4 11.5H10.9542M10.9542 15.1719L10.9542 11.5" />
      </svg>
    )
  }

  return icons[name] || icons['note_alt']
})
