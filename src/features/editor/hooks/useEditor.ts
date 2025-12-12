import { useState, useCallback, useEffect } from 'react'
import type {
  ContractType,
  ContractTypeId,
  ContractFormData,
  FormField,
  FormSection
} from '../types'
import { editorApi } from '../api/editorApi'
import { initialFormData, wizardSteps } from '../data/mockData'

export function useEditor() {
  const [currentStep, setCurrentStep] = useState(1)
  const [contractTypes, setContractTypes] = useState<ContractType[]>([])
  const [selectedContractType, setSelectedContractType] = useState<ContractTypeId | null>(null)
  const [formData, setFormData] = useState<ContractFormData>(initialFormData)
  const [formSections, setFormSections] = useState<FormSection[]>([])
  const [formFields, setFormFields] = useState<FormField[]>([])
  const [generatedContract, setGeneratedContract] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isGenerating, setIsGenerating] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [isExporting, setIsExporting] = useState(false)

  const totalSteps = wizardSteps.length

  // Load contract types on mount
  useEffect(() => {
    const loadContractTypes = async () => {
      setIsLoading(true)
      try {
        const types = await editorApi.getContractTypes()
        setContractTypes(types)
      } catch (error) {
        console.error('Failed to load contract types:', error)
      } finally {
        setIsLoading(false)
      }
    }
    loadContractTypes()
  }, [])

  // Load form fields when contract type is selected
  useEffect(() => {
    const loadFormFields = async () => {
      if (!selectedContractType) return

      try {
        const { sections, fields } = await editorApi.getFormFields(selectedContractType)
        setFormSections(sections)
        setFormFields(fields)
      } catch (error) {
        console.error('Failed to load form fields:', error)
      }
    }
    loadFormFields()
  }, [selectedContractType])

  const selectContractType = useCallback((typeId: ContractTypeId) => {
    setSelectedContractType(typeId)
    // Reset form data when changing contract type
    setFormData(initialFormData)
    setGeneratedContract(null)
  }, [])

  const updateFormField = useCallback((fieldId: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [fieldId]: value
    }))
  }, [])

  const goToNextStep = useCallback(() => {
    if (currentStep < totalSteps) {
      setCurrentStep(prev => prev + 1)
    }
  }, [currentStep, totalSteps])

  const goToPreviousStep = useCallback(() => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1)
    }
  }, [currentStep])

  const goToStep = useCallback(
    (step: number) => {
      if (step >= 1 && step <= totalSteps) {
        setCurrentStep(step)
      }
    },
    [totalSteps]
  )

  const canProceedStep1 = selectedContractType !== null
  const canProceedStep2 = useCallback(() => {
    // Check if all required fields are filled
    const requiredFields = formFields.filter(f => f.required)
    return requiredFields.every(field => {
      const value = formData[field.id as keyof ContractFormData]
      return value && value.trim() !== ''
    })
  }, [formFields, formData])

  const generateContract = useCallback(async () => {
    if (!selectedContractType) return

    setIsGenerating(true)
    try {
      const content = await editorApi.generateContract(selectedContractType, formData)
      setGeneratedContract(content)
    } catch (error) {
      console.error('Failed to generate contract:', error)
    } finally {
      setIsGenerating(false)
    }
  }, [selectedContractType, formData])

  const exportContract = useCallback(
    async (format: 'pdf' | 'docx') => {
      if (!generatedContract) return

      setIsExporting(true)
      try {
        const result = await editorApi.exportContract(format, generatedContract)
        if (result.success) {
          // Show success message (in real app, this would trigger a download)
          alert(result.message)
        }
      } catch (error) {
        console.error('Failed to export contract:', error)
      } finally {
        setIsExporting(false)
      }
    },
    [generatedContract]
  )

  const saveDraft = useCallback(async () => {
    if (!selectedContractType) return

    setIsSaving(true)
    try {
      const result = await editorApi.saveDraft(selectedContractType, formData)
      if (result.success) {
        alert('Đã lưu bản nháp thành công!')
      }
    } catch (error) {
      console.error('Failed to save draft:', error)
    } finally {
      setIsSaving(false)
    }
  }, [selectedContractType, formData])

  const resetEditor = useCallback(() => {
    setCurrentStep(1)
    setSelectedContractType(null)
    setFormData(initialFormData)
    setGeneratedContract(null)
  }, [])

  const getStepInfo = useCallback(() => {
    return wizardSteps.find(s => s.step === currentStep) || wizardSteps[0]
  }, [currentStep])

  return {
    // State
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
    isSaving,
    isExporting,

    // Actions
    selectContractType,
    updateFormField,
    goToNextStep,
    goToPreviousStep,
    goToStep,
    generateContract,
    exportContract,
    saveDraft,
    resetEditor,

    // Helpers
    canProceedStep1,
    canProceedStep2,
    getStepInfo
  }
}
