// Contract Types for Editor
export type ContractTypeId = 'labor' | 'sales' | 'service' | 'rental' | 'partnership'

export interface ContractType {
  id: ContractTypeId
  name: string
  description: string
  icon: string
}

// Form Fields for Step 2
export interface FormField {
  id: string
  label: string
  type: 'text' | 'date' | 'number' | 'textarea' | 'select'
  placeholder?: string
  required: boolean
  options?: { value: string; label: string }[]
  section: string
}

export interface FormSection {
  id: string
  title: string
  description?: string
}

// Contract Data
export interface ContractFormData {
  // Party A (Bên A)
  partyAName: string
  partyARepresentative: string
  partyAPosition: string
  partyAAddress: string
  partyAPhone: string
  partyATaxCode: string

  // Party B (Bên B)
  partyBName: string
  partyBBirthDate: string
  partyBIdNumber: string
  partyBIdDate: string
  partyBIdPlace: string
  partyBAddress: string
  partyBPhone: string

  // Contract Details
  position: string
  department: string
  workLocation: string
  contractDuration: string
  startDate: string
  endDate: string
  probationPeriod: string

  // Salary & Benefits
  baseSalary: string
  allowance: string
  paymentMethod: string
  paymentDate: string
  workingHours: string
  insuranceRate: string

  // Additional fields
  [key: string]: string
}

// Editor State
export interface EditorState {
  currentStep: number
  selectedContractType: ContractTypeId | null
  formData: ContractFormData
  isGenerating: boolean
  generatedContract: string | null
}

// Wizard Step
export interface WizardStep {
  step: number
  title: string
  description: string
}
