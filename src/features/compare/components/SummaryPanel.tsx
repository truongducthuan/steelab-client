interface SummaryPanelProps {
  summary: {
    added: number
    removed: number
    modified: number
  }
  currentIndex: number
  totalChanges: number
  onNavigate: (direction: 'prev' | 'next') => void
  onExport: () => void
  isExporting: boolean
}

export function SummaryPanel({
  summary,
  currentIndex,
  totalChanges,
  onNavigate,
  onExport,
  isExporting
}: SummaryPanelProps) {
  return (
    <div className="w-72 flex-shrink-0">
      <div className="sticky top-8 bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark rounded-xl shadow-sm p-5">
        <h3 className="text-lg font-bold text-text-primary-light dark:text-text-primary-dark mb-4">
          Tóm tắt thay đổi
        </h3>

        {/* Summary Stats */}
        <div className="flex flex-col gap-3 mb-6">
          <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/30 rounded-lg">
            <div className="flex items-center gap-3">
              <svg
                className="w-6 h-6 text-green-600 dark:text-green-400"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
              </svg>
              <span className="font-medium text-green-800 dark:text-green-200">Thêm</span>
            </div>
            <span className="font-bold text-lg text-green-800 dark:text-green-200">
              {summary.added}
            </span>
          </div>

          <div className="flex items-center justify-between p-3 bg-red-50 dark:bg-red-900/30 rounded-lg">
            <div className="flex items-center gap-3">
              <svg
                className="w-6 h-6 text-red-600 dark:text-red-400"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5 11H7v-2h10v2z" />
              </svg>
              <span className="font-medium text-red-800 dark:text-red-200">Xóa</span>
            </div>
            <span className="font-bold text-lg text-red-800 dark:text-red-200">
              {summary.removed}
            </span>
          </div>

          <div className="flex items-center justify-between p-3 bg-yellow-50 dark:bg-yellow-900/30 rounded-lg">
            <div className="flex items-center gap-3">
              <svg
                className="w-6 h-6 text-yellow-600 dark:text-yellow-400"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z" />
              </svg>
              <span className="font-medium text-yellow-800 dark:text-yellow-200">Sửa đổi</span>
            </div>
            <span className="font-bold text-lg text-yellow-800 dark:text-yellow-200">
              {summary.modified}
            </span>
          </div>
        </div>

        {/* Navigation */}
        <h4 className="text-base font-bold text-text-primary-light dark:text-text-primary-dark mb-3">
          Điều hướng thay đổi
        </h4>

        {totalChanges > 0 && (
          <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark mb-3">
            {currentIndex + 1} / {totalChanges}
          </p>
        )}

        <div className="flex justify-between items-center gap-3 mb-6">
          <button
            onClick={() => onNavigate('prev')}
            disabled={totalChanges === 0}
            className="flex-1 flex items-center justify-center gap-2 h-9 px-3 rounded-lg bg-background-light dark:bg-background-dark hover:bg-border-light dark:hover:bg-border-dark text-text-primary-light dark:text-text-primary-dark text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 15l7-7 7 7"
              />
            </svg>
            Trước
          </button>
          <button
            onClick={() => onNavigate('next')}
            disabled={totalChanges === 0}
            className="flex-1 flex items-center justify-center gap-2 h-9 px-3 rounded-lg bg-background-light dark:bg-background-dark hover:bg-border-light dark:hover:bg-border-dark text-text-primary-light dark:text-text-primary-dark text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Tiếp theo
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
        </div>

        {/* Export Button */}
        <button
          onClick={onExport}
          disabled={isExporting}
          className="w-full flex items-center justify-center gap-2 h-10 px-4 rounded-lg bg-primary hover:bg-primary-600 text-white text-sm font-bold disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isExporting ? (
            <>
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
              Đang xuất...
            </>
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                />
              </svg>
              Xuất báo cáo
            </>
          )}
        </button>
      </div>
    </div>
  )
}
