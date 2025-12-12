import { useState } from 'react'
import type { ContractTemplate } from '../types'

interface TemplateModalProps {
  template: ContractTemplate
  isOpen: boolean
  onClose: () => void
  onCreate: (templateId: string, title: string) => Promise<void>
  isCreating: boolean
}

export function TemplateModal({
  template,
  isOpen,
  onClose,
  onCreate,
  isCreating
}: TemplateModalProps) {
  const [title, setTitle] = useState(`${template.name} - Bản nháp mới`)

  if (!isOpen) return null

  const handleCreate = async () => {
    await onCreate(template.id, title)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative bg-surface-light dark:bg-surface-dark rounded-xl shadow-2xl max-w-lg w-full mx-4 animate-fade-in">
        {/* Header */}
        <div className="p-6 border-b border-border-light dark:border-border-dark">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-xl font-bold text-text-primary-light dark:text-text-primary-dark">
                {template.name}
              </h2>
              <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark mt-1">
                {template.description}
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-background-light dark:hover:bg-background-dark transition-colors"
            >
              <svg
                className="w-5 h-5 text-text-secondary-light dark:text-text-secondary-dark"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Template sections preview */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-text-primary-light dark:text-text-primary-dark mb-3">
              Các phần trong mẫu:
            </h3>
            <ul className="space-y-2">
              {template.sections.map((section, index) => (
                <li
                  key={section.id}
                  className="flex items-center gap-3 text-sm text-text-secondary-light dark:text-text-secondary-dark"
                >
                  <span className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-medium">
                    {index + 1}
                  </span>
                  <span>{section.title}</span>
                  {section.isRequired && <span className="text-xs text-red-500">*</span>}
                </li>
              ))}
            </ul>
          </div>

          {/* Title input */}
          <div>
            <label
              htmlFor="draft-title"
              className="block text-sm font-medium text-text-primary-light dark:text-text-primary-dark mb-2"
            >
              Tên văn bản
            </label>
            <input
              type="text"
              id="draft-title"
              value={title}
              onChange={e => setTitle(e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark text-text-primary-light dark:text-text-primary-dark focus:outline-none focus:ring-2 focus:ring-primary/50"
              placeholder="Nhập tên văn bản..."
            />
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-border-light dark:border-border-dark flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-background-light dark:bg-background-dark text-text-primary-light dark:text-text-primary-dark hover:bg-border-light dark:hover:bg-border-dark transition-colors"
          >
            Hủy
          </button>
          <button
            onClick={handleCreate}
            disabled={isCreating || !title.trim()}
            className="px-4 py-2 rounded-lg bg-primary hover:bg-primary-600 text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
          >
            {isCreating ? (
              <>
                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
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
                Đang tạo...
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 4v16m8-8H4"
                  />
                </svg>
                Tạo văn bản
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
