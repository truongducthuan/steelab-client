import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDraft } from '../hooks/useDraft'
import { TemplateCard } from './TemplateCard'
import { TemplateModal } from './TemplateModal'
import type { ContractTemplate } from '../types'

export function DraftPage() {
  const navigate = useNavigate()
  const {
    filteredTemplates,
    recentDrafts,
    selectedTemplate,
    isLoading,
    isCreating,
    searchQuery,
    searchTemplates,
    createDraft,
    setSelectedTemplate
  } = useDraft()

  const [showModal, setShowModal] = useState(false)

  const handleTemplateClick = (template: ContractTemplate) => {
    setSelectedTemplate(template)
    setShowModal(true)
  }

  const handleCreateDraft = async (templateId: string, title: string) => {
    await createDraft(templateId, title)
    // Navigate to the editor page
    navigate('/editor')
  }

  if (isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <svg
            className="w-12 h-12 mx-auto mb-4 text-primary animate-spin"
            fill="none"
            viewBox="0 0 24 24"
          >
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
          <p className="text-text-secondary-light dark:text-text-secondary-dark">Đang tải...</p>
        </div>
      </div>
    )
  }

  return (
    <main className="flex-1 p-8 overflow-y-auto">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex flex-wrap justify-between gap-4 items-center mb-6">
          <div>
            <h1 className="text-4xl font-black text-text-primary-light dark:text-text-primary-dark tracking-tight">
              Thư viện Mẫu Hợp đồng
            </h1>
            <p className="text-text-secondary-light dark:text-text-secondary-dark mt-2">
              Chọn một mẫu để bắt đầu soạn thảo
            </p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <div className="flex w-full items-stretch rounded-lg h-12 bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark focus-within:ring-2 focus-within:ring-primary/50">
            <div className="flex items-center justify-center pl-4 text-text-secondary-light dark:text-text-secondary-dark">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={e => searchTemplates(e.target.value)}
              placeholder="Tìm kiếm mẫu hợp đồng..."
              className="flex-1 bg-transparent border-none px-4 text-text-primary-light dark:text-text-primary-dark placeholder:text-text-secondary-light/50 dark:placeholder:text-text-secondary-dark/50 focus:outline-none focus:ring-0"
            />
          </div>
        </div>

        {/* Recent Drafts */}
        {recentDrafts.length > 0 && !searchQuery && (
          <div className="mb-8">
            <h2 className="text-lg font-bold text-text-primary-light dark:text-text-primary-dark mb-4">
              Bản nháp gần đây
            </h2>
            <div className="flex gap-4 overflow-x-auto pb-2">
              {recentDrafts.slice(0, 5).map(draft => (
                <div
                  key={draft.id}
                  className="flex-shrink-0 w-64 p-4 rounded-lg bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark hover:border-primary/30 cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        draft.status === 'draft'
                          ? 'bg-yellow-500'
                          : draft.status === 'completed'
                            ? 'bg-green-500'
                            : 'bg-blue-500'
                      }`}
                    />
                    <span className="text-xs text-text-secondary-light dark:text-text-secondary-dark capitalize">
                      {draft.status === 'draft'
                        ? 'Bản nháp'
                        : draft.status === 'completed'
                          ? 'Hoàn thành'
                          : 'Đã ký'}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-text-primary-light dark:text-text-primary-dark truncate">
                    {draft.title}
                  </p>
                  <p className="text-xs text-text-secondary-light dark:text-text-secondary-dark mt-1">
                    Cập nhật: {draft.updatedAt.toLocaleDateString('vi-VN')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Template Grid */}
        <div>
          {searchQuery && (
            <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark mb-4">
              Tìm thấy {filteredTemplates.length} kết quả cho &quot;{searchQuery}&quot;
            </p>
          )}

          {filteredTemplates.length === 0 ? (
            <div className="text-center py-12">
              <svg
                className="w-16 h-16 mx-auto mb-4 text-text-secondary-light/30 dark:text-text-secondary-dark/30"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <h3 className="text-lg font-medium text-text-primary-light dark:text-text-primary-dark mb-2">
                Không tìm thấy mẫu
              </h3>
              <p className="text-text-secondary-light dark:text-text-secondary-dark">
                Thử tìm kiếm với từ khóa khác
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-6">
              {filteredTemplates.map(template => (
                <TemplateCard key={template.id} template={template} onClick={handleTemplateClick} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Template Modal */}
      {selectedTemplate && (
        <TemplateModal
          template={selectedTemplate}
          isOpen={showModal}
          onClose={() => {
            setShowModal(false)
            setSelectedTemplate(null)
          }}
          onCreate={handleCreateDraft}
          isCreating={isCreating}
        />
      )}
    </main>
  )
}
