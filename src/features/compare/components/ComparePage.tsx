import { useEffect } from 'react'
import { useCompare } from '../hooks/useCompare'
import { DocumentPanel } from './DocumentPanel'
import { SummaryPanel } from './SummaryPanel'
import { UploadSection } from './UploadSection'

export function ComparePage() {
  const {
    currentComparison,
    isLoading,
    isComparing,
    isExporting,
    currentChangeIndex,
    loadComparison,
    compareDocuments,
    exportReport,
    navigateChange
  } = useCompare()

  // Load default comparison on mount
  useEffect(() => {
    loadComparison('compare-1')
  }, [loadComparison])

  const handleExport = () => {
    exportReport('pdf')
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
    <div className="flex-1 p-8 overflow-y-auto">
      {/* Breadcrumbs */}
      <div className="flex flex-wrap gap-2 mb-2">
        <a
          href="/"
          className="text-text-secondary-light dark:text-text-secondary-dark text-sm font-medium hover:text-primary"
        >
          Trang chủ
        </a>
        <span className="text-text-secondary-light/50 dark:text-text-secondary-dark/50 text-sm">
          /
        </span>
        <span className="text-text-primary-light dark:text-text-primary-dark text-sm font-medium">
          So sánh
        </span>
      </div>

      {/* Page Header */}
      <div className="flex flex-wrap justify-between items-center gap-3 mb-6">
        <h1 className="text-3xl font-black text-text-primary-light dark:text-text-primary-dark tracking-tight">
          So Sánh Hợp Đồng
        </h1>
      </div>

      {/* Upload Section */}
      <UploadSection onCompare={compareDocuments} isComparing={isComparing} />

      {/* Comparison View */}
      {currentComparison && (
        <div className="flex gap-6">
          {/* Document Panels */}
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-6">
            <DocumentPanel document={currentComparison.originalDocument} type="original" />
            <DocumentPanel document={currentComparison.modifiedDocument} type="modified" />
          </div>

          {/* Summary Panel */}
          <SummaryPanel
            summary={currentComparison.summary}
            currentIndex={currentChangeIndex}
            totalChanges={currentComparison.changes.length}
            onNavigate={navigateChange}
            onExport={handleExport}
            isExporting={isExporting}
          />
        </div>
      )}

      {/* Empty State */}
      {!currentComparison && !isLoading && (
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
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
          <h3 className="text-lg font-medium text-text-primary-light dark:text-text-primary-dark mb-2">
            Chưa có so sánh nào
          </h3>
          <p className="text-text-secondary-light dark:text-text-secondary-dark">
            Tải lên hai tài liệu để bắt đầu so sánh
          </p>
        </div>
      )}
    </div>
  )
}
