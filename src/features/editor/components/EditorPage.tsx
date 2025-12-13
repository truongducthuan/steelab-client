import { useEditor } from '../hooks/useEditor'
import { Breadcrumbs } from './Breadcrumbs'
import { StepProgress } from './StepProgress'
import { Step1ContractType } from './Step1ContractType'
import { Step2FormInput } from './Step2FormInput'
import { Step3Preview } from './Step3Preview'

export function EditorPage() {
  const {
    currentStep,
    totalSteps,
    contractTypes,
    selectedContractType,
    formData,
    formSections,
    formFields,
    generatedContract,
    isLoading,
    isGenerating,
    isExporting,
    selectContractType,
    updateFormField,
    goToNextStep,
    goToPreviousStep,
    generateContract,
    exportContract,
    canProceedStep1
  } = useEditor()

  const breadcrumbItems = [
    { label: 'Trang chủ', path: '/' },
    { label: 'Soạn thảo hợp đồng', path: '/draft' },
    { label: `Bước ${currentStep}` }
  ]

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
    <main className="flex-1 p-8 overflow-auto">
      <div className="max-w-4xl mx-auto">
        {/* Breadcrumbs */}
        <Breadcrumbs items={breadcrumbItems} />

        {/* Page Header */}
        <header className="mb-6">
          <h1 className="text-text-primary-light dark:text-white text-4xl font-black leading-tight tracking-[-0.033em]">
            Soạn Thảo Hợp Đồng
          </h1>
        </header>

        {/* Step Progress */}
        <StepProgress currentStep={currentStep} totalSteps={totalSteps} />

        {/* Step Content */}
        {currentStep === 1 && (
          <Step1ContractType
            contractTypes={contractTypes}
            selectedType={selectedContractType}
            onSelect={selectContractType}
          />
        )}

        {currentStep === 2 && (
          <Step2FormInput
            sections={formSections}
            fields={formFields}
            formData={formData}
            onFieldChange={updateFormField}
          />
        )}

        {currentStep === 3 && (
          <Step3Preview
            generatedContract={generatedContract}
            isGenerating={isGenerating}
            isExporting={isExporting}
            onGenerate={generateContract}
            onExport={exportContract}
          />
        )}

        {/* Action Buttons */}
        <div className="flex justify-between pt-10 mt-6 border-t border-gray-200 dark:border-gray-700">
          <div>
            {currentStep > 1 && (
              <button
                onClick={goToPreviousStep}
                className="px-6 py-2.5 text-sm font-semibold text-text-primary-light dark:text-white bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors inline-flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
                Quay lại
              </button>
            )}
          </div>

          <div>
            {currentStep < totalSteps && (
              <button
                onClick={goToNextStep}
                disabled={currentStep === 1 && !canProceedStep1}
                className="px-6 py-2.5 text-sm font-semibold text-white bg-primary rounded-lg shadow-sm hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center gap-2"
              >
                Tiếp tục
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
