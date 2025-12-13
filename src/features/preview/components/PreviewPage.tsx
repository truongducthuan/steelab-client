import { useNavigate } from 'react-router-dom'
import { usePreview } from '../hooks/usePreview'
import { ExportModal } from './ExportModal'

export function PreviewPage() {
  const navigate = useNavigate()
  const {
    contract,
    isLoading,
    isExporting,
    isSaving,
    isEditing,
    showExportModal,
    startEditing,
    cancelEditing,
    saveChanges,
    exportContract,
    setShowExportModal
  } = usePreview()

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
          <p className="text-slate-500 dark:text-slate-400">Đang tải...</p>
        </div>
      </div>
    )
  }

  if (!contract) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <p className="text-slate-500 dark:text-slate-400">Không tìm thấy hợp đồng</p>
        </div>
      </div>
    )
  }

  return (
    <main className="flex-1 overflow-y-auto">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <div className="flex flex-wrap items-center gap-2 pb-6">
          <button
            onClick={() => navigate('/draft')}
            className="text-primary text-sm font-medium leading-normal hover:underline"
          >
            Soạn thảo
          </button>
          <span className="text-slate-400 dark:text-slate-500 text-sm font-medium leading-normal">
            /
          </span>
          <span className="text-slate-800 dark:text-slate-200 text-sm font-medium leading-normal">
            Xem trước hợp đồng
          </span>
        </div>

        {/* Page Header & Buttons */}
        <header className="flex flex-wrap items-start justify-between gap-4 pb-8">
          <div className="flex flex-col gap-2">
            <h1 className="text-slate-900 dark:text-slate-50 text-3xl font-bold leading-tight">
              Xem trước Hợp đồng
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-base font-normal leading-normal">
              Kiểm tra lại nội dung hợp đồng trước khi xuất file.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {isEditing ? (
              <>
                <button
                  onClick={cancelEditing}
                  className="flex min-w-[84px] cursor-pointer items-center justify-center gap-2 rounded-lg h-10 px-4 bg-slate-200 text-slate-800 text-sm font-bold hover:bg-slate-300 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                  <span>Hủy</span>
                </button>
                <button
                  onClick={saveChanges}
                  disabled={isSaving}
                  className="flex min-w-[84px] cursor-pointer items-center justify-center gap-2 rounded-lg h-10 px-4 bg-green-600 text-white text-sm font-bold hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {isSaving ? (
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
                      <span>Đang lưu...</span>
                    </>
                  ) : (
                    <>
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span>Lưu thay đổi</span>
                    </>
                  )}
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={startEditing}
                  className="flex min-w-[84px] cursor-pointer items-center justify-center gap-2 rounded-lg h-10 px-4 bg-slate-200 text-slate-800 text-sm font-bold hover:bg-slate-300 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                    />
                  </svg>
                  <span>Chỉnh sửa</span>
                </button>
                <button
                  onClick={() => setShowExportModal(true)}
                  className="flex min-w-[84px] cursor-pointer items-center justify-center gap-2 rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold hover:bg-blue-700 transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                    />
                  </svg>
                  <span>Xuất File</span>
                </button>
              </>
            )}
          </div>
        </header>

        {/* Contract Info Bar */}
        <div className="flex flex-wrap items-center gap-4 mb-6 p-4 bg-slate-100 dark:bg-slate-800 rounded-lg">
          <div className="flex items-center gap-2">
            <span className="text-sm text-slate-500 dark:text-slate-400">Số hợp đồng:</span>
            <span className="text-sm font-medium text-slate-800 dark:text-slate-200">
              {contract.contractNumber}
            </span>
          </div>
          <div className="w-px h-4 bg-slate-300 dark:bg-slate-600" />
          <div className="flex items-center gap-2">
            <span className="text-sm text-slate-500 dark:text-slate-400">Loại:</span>
            <span className="text-sm font-medium text-slate-800 dark:text-slate-200">
              {contract.title}
            </span>
          </div>
          <div className="w-px h-4 bg-slate-300 dark:bg-slate-600" />
          <div className="flex items-center gap-2">
            <span className="text-sm text-slate-500 dark:text-slate-400">Trạng thái:</span>
            <span
              className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                contract.status === 'draft'
                  ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
                  : contract.status === 'reviewing'
                    ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'
                    : contract.status === 'approved'
                      ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                      : 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400'
              }`}
            >
              {contract.status === 'draft'
                ? 'Bản nháp'
                : contract.status === 'reviewing'
                  ? 'Đang xét duyệt'
                  : contract.status === 'approved'
                    ? 'Đã duyệt'
                    : 'Đã ký'}
            </span>
          </div>
        </div>

        {/* Contract Document */}
        <div className="rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div
            className="prose prose-slate max-w-none p-6 sm:p-8 dark:prose-invert"
            dangerouslySetInnerHTML={{ __html: contract.content }}
          />
        </div>

        {/* Bottom Actions */}
        <div className="flex flex-wrap justify-between gap-4 mt-8 pt-6 border-t border-slate-200 dark:border-slate-700">
          <button
            onClick={() => navigate('/editor')}
            className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            <span className="text-sm font-medium">Quay lại soạn thảo</span>
          </button>

          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Cập nhật lần cuối:{' '}
              {contract.updatedAt.toLocaleString('vi-VN', {
                dateStyle: 'short',
                timeStyle: 'short'
              })}
            </span>
          </div>
        </div>
      </div>

      {/* Export Modal */}
      <ExportModal
        isOpen={showExportModal}
        isExporting={isExporting}
        onClose={() => setShowExportModal(false)}
        onExport={exportContract}
      />
    </main>
  )
}
