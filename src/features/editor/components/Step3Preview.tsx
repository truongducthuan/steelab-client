import { useNavigate } from 'react-router-dom'

interface Step3PreviewProps {
  generatedContract: string | null
  isGenerating: boolean
  isExporting: boolean
  onGenerate: () => void
  onExport: (format: 'pdf' | 'docx') => void
}

export function Step3Preview({
  generatedContract,
  isGenerating,
  isExporting,
  onGenerate,
  onExport
}: Step3PreviewProps) {
  const navigate = useNavigate()
  return (
    <div>
      <h3 className="text-text-primary-light dark:text-white tracking-light text-2xl font-bold leading-tight text-left pb-2 pt-5">
        Bước 3: Xem và xuất hợp đồng
      </h3>
      <p className="text-gray-600 dark:text-gray-400 text-base font-normal leading-normal pb-8">
        Xem lại nội dung hợp đồng và xuất ra file Word hoặc PDF.
      </p>

      {/* Generate button */}
      {!generatedContract && !isGenerating && (
        <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
          <svg
            className="w-16 h-16 mx-auto mb-4 text-primary/30"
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
          <h4 className="text-lg font-medium text-text-primary-light dark:text-white mb-2">
            Tạo hợp đồng
          </h4>
          <p className="text-gray-500 dark:text-gray-400 mb-6">
            Nhấn nút bên dưới để AI tạo hợp đồng dựa trên thông tin bạn đã nhập.
          </p>
          <button
            onClick={onGenerate}
            className="px-6 py-2.5 bg-primary hover:bg-primary/90 text-white font-semibold rounded-lg shadow-sm transition-colors inline-flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 10V3L4 14h7v7l9-11h-7z"
              />
            </svg>
            Tạo hợp đồng
          </button>
        </div>
      )}

      {/* Loading state */}
      {isGenerating && (
        <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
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
          <p className="text-text-secondary-light dark:text-gray-400">Đang tạo hợp đồng...</p>
        </div>
      )}

      {/* Contract preview */}
      {generatedContract && !isGenerating && (
        <div className="space-y-6">
          {/* Export buttons */}
          <div className="flex flex-wrap gap-3 justify-between">
            <button
              onClick={onGenerate}
              className="px-4 py-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-text-primary-light dark:text-white font-medium rounded-lg transition-colors inline-flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
              Tạo lại
            </button>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => navigate('/preview')}
                className="px-4 py-2 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-800 dark:text-white font-medium rounded-lg transition-colors inline-flex items-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
                Xem trước đầy đủ
              </button>
              <button
                onClick={() => onExport('docx')}
                disabled={isExporting}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors inline-flex items-center gap-2 disabled:opacity-50"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                Xuất Word
              </button>
              <button
                onClick={() => onExport('pdf')}
                disabled={isExporting}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg transition-colors inline-flex items-center gap-2 disabled:opacity-50"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                Xuất PDF
              </button>
            </div>
          </div>

          {/* Contract document */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-lg overflow-hidden">
            <div className="bg-gray-50 dark:bg-gray-800 px-6 py-3 border-b border-gray-200 dark:border-gray-700">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Xem trước hợp đồng
              </p>
            </div>
            <div
              className="p-8 prose prose-sm max-w-none text-gray-800"
              dangerouslySetInnerHTML={{ __html: generatedContract }}
            />
          </div>
        </div>
      )}
    </div>
  )
}
