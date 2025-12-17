import { useState, useMemo } from 'react'
import { useQuery, useMutation } from '@tanstack/react-query'
import type { ContractTypeId, ContractFormData } from '../types'
import { editorApi } from '../api/editorApi'
import { initialFormData, wizardSteps } from '../data/mockData'
import { logger } from '@/services/logger'

export const editorKeys = {
  all: ['editor'] as const,
  contractTypes: () => [...editorKeys.all, 'contractTypes'] as const,
  formFields: (contractTypeId: ContractTypeId) =>
    [...editorKeys.all, 'formFields', contractTypeId] as const
}

export function useEditor() {
  const [currentStep, setCurrentStep] = useState(1)
  const [selectedContractType, setSelectedContractType] = useState<ContractTypeId | null>(null)
  const [formData, setFormData] = useState<ContractFormData>(initialFormData)
  const [generatedContract, setGeneratedContract] = useState<string | null>(null)

  const totalSteps = wizardSteps.length

  // Query for contract types
  const contractTypesQuery = useQuery({
    queryKey: editorKeys.contractTypes(),
    queryFn: editorApi.getContractTypes
  })

  // Query for form fields (enabled only when contract type is selected)
  const formFieldsQuery = useQuery({
    queryKey: editorKeys.formFields(selectedContractType!),
    queryFn: () => editorApi.getFormFields(selectedContractType!),
    enabled: !!selectedContractType
  })

  // Mutation for generating contract
  const generateContractMutation = useMutation({
    mutationFn: () => {
      if (!selectedContractType) {
        throw new Error('No contract type selected')
      }
      return editorApi.generateContract(selectedContractType, formData)
    },
    onSuccess: content => {
      setGeneratedContract(content)
    },
    onError: error => {
      logger.error('Failed to generate contract', 'useEditor', error)
    }
  })

  // Mutation for exporting contract
  const exportContractMutation = useMutation({
    mutationFn: (format: 'pdf' | 'docx') => {
      if (!generatedContract) {
        throw new Error('No generated contract')
      }
      return editorApi.exportContract(format, generatedContract)
    },
    onSuccess: result => {
      if (result.success) {
        alert(result.message)
      }
    },
    onError: error => {
      logger.error('Failed to export contract', 'useEditor', error)
    }
  })

  // Mutation for saving draft
  const saveDraftMutation = useMutation({
    mutationFn: () => {
      if (!selectedContractType) {
        throw new Error('No contract type selected')
      }
      return editorApi.saveDraft(selectedContractType, formData)
    },
    onSuccess: result => {
      if (result.success) {
        alert('Đã lưu bản nháp thành công!')
      }
    },
    onError: error => {
      logger.error('Failed to save draft', 'useEditor', error)
    }
  })

  const selectContractType = (typeId: ContractTypeId) => {
    setSelectedContractType(typeId)
    setFormData(initialFormData)
    setGeneratedContract(null)
  }

  const updateFormField = (fieldId: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [fieldId]: value
    }))
  }

  const goToNextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(prev => prev + 1)
    }
  }

  const goToPreviousStep = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1)
    }
  }

  const goToStep = (step: number) => {
    if (step >= 1 && step <= totalSteps) {
      setCurrentStep(step)
    }
  }

  const canProceedStep1 = selectedContractType !== null

  const canProceedStep2 = useMemo(() => {
    const fields = formFieldsQuery.data?.fields ?? []
    const requiredFields = fields.filter(f => f.required)
    return requiredFields.every(field => {
      const value = formData[field.id as keyof ContractFormData]
      return value && value.trim() !== ''
    })
  }, [formFieldsQuery.data?.fields, formData])

  const generateContract = () => {
    generateContractMutation.mutate()
  }

  const exportContract = (format: 'pdf' | 'docx') => {
    exportContractMutation.mutate(format)
  }

  const saveDraft = () => {
    saveDraftMutation.mutate()
  }

  const resetEditor = () => {
    setCurrentStep(1)
    setSelectedContractType(null)
    setFormData(initialFormData)
    setGeneratedContract(null)
  }

  const getStepInfo = useMemo(() => {
    return wizardSteps.find(s => s.step === currentStep) || wizardSteps[0]
  }, [currentStep])

  return {
    // State
    currentStep,
    totalSteps,
    contractTypes: contractTypesQuery.data ?? [],
    selectedContractType,
    formData,
    formSections: formFieldsQuery.data?.sections ?? [],
    formFields: formFieldsQuery.data?.fields ?? [],
    generatedContract,
    isLoading: contractTypesQuery.isLoading,
    isGenerating: generateContractMutation.isPending,
    isSaving: saveDraftMutation.isPending,
    isExporting: exportContractMutation.isPending,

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
