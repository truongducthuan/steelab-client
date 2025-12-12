import { useState, useRef } from 'react'

interface UploadSectionProps {
  onCompare: (originalFile: File, modifiedFile: File) => void
  isComparing: boolean
}

export function UploadSection({ onCompare, isComparing }: UploadSectionProps) {
  const [originalFile, setOriginalFile] = useState<File | null>(null)
  const [modifiedFile, setModifiedFile] = useState<File | null>(null)
  const originalInputRef = useRef<HTMLInputElement>(null)
  const modifiedInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = (
    type: 'original' | 'modified',
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0]
    if (file) {
      if (type === 'original') {
        setOriginalFile(file)
      } else {
        setModifiedFile(file)
      }
    }
  }

  const handleCompare = () => {
    if (originalFile && modifiedFile) {
      onCompare(originalFile, modifiedFile)
    }
  }

  return (
    <div className="bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark rounded-xl p-6 mb-6">
      <h3 className="text-lg font-bold text-text-primary-light dark:text-text-primary-dark mb-4">
        Tải lên tài liệu để so sánh
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        {/* Original File Upload */}
        <div
          onClick={() => originalInputRef.current?.click()}
          className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors ${
            originalFile
              ? 'border-primary bg-primary/5'
              : 'border-border-light dark:border-border-dark hover:border-primary hover:bg-primary/5'
          }`}
        >
          <input
            ref={originalInputRef}
            type="file"
            accept=".doc,.docx,.pdf"
            onChange={e => handleFileChange('original', e)}
            className="hidden"
          />
          <svg
            className={`w-10 h-10 mx-auto mb-3 ${
              originalFile
                ? 'text-primary'
                : 'text-text-secondary-light dark:text-text-secondary-dark'
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
          <p className="font-medium text-text-primary-light dark:text-text-primary-dark mb-1">
            {originalFile ? originalFile.name : 'Bản gốc'}
          </p>
          <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
            {originalFile
              ? `${(originalFile.size / 1024).toFixed(1)} KB`
              : 'Kéo thả hoặc nhấn để chọn file'}
          </p>
        </div>

        {/* Modified File Upload */}
        <div
          onClick={() => modifiedInputRef.current?.click()}
          className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors ${
            modifiedFile
              ? 'border-primary bg-primary/5'
              : 'border-border-light dark:border-border-dark hover:border-primary hover:bg-primary/5'
          }`}
        >
          <input
            ref={modifiedInputRef}
            type="file"
            accept=".doc,.docx,.pdf"
            onChange={e => handleFileChange('modified', e)}
            className="hidden"
          />
          <svg
            className={`w-10 h-10 mx-auto mb-3 ${
              modifiedFile
                ? 'text-primary'
                : 'text-text-secondary-light dark:text-text-secondary-dark'
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
            />
          </svg>
          <p className="font-medium text-text-primary-light dark:text-text-primary-dark mb-1">
            {modifiedFile ? modifiedFile.name : 'Bản sửa đổi'}
          </p>
          <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
            {modifiedFile
              ? `${(modifiedFile.size / 1024).toFixed(1)} KB`
              : 'Kéo thả hoặc nhấn để chọn file'}
          </p>
        </div>
      </div>

      <button
        onClick={handleCompare}
        disabled={!originalFile || !modifiedFile || isComparing}
        className="w-full flex items-center justify-center gap-2 h-11 px-4 rounded-lg bg-primary hover:bg-primary-600 text-white text-sm font-bold disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {isComparing ? (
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
            Đang phân tích...
          </>
        ) : (
          <>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
              />
            </svg>
            So sánh ngay
          </>
        )}
      </button>
    </div>
  )
}
