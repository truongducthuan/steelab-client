export type ContractCategory =
  | 'labor'
  | 'sales'
  | 'service'
  | 'lease'
  | 'partnership'
  | 'memorandum'
  | 'nda'
  | 'construction'

export interface ContractTemplate {
  id: string
  name: string
  description: string
  category: ContractCategory
  icon: string
  color: string
  usageCount: number
  lastUpdated: Date
  sections: TemplateSection[]
}

export interface TemplateSection {
  id: string
  title: string
  content: string
  isRequired: boolean
  order: number
}

export interface DraftDocument {
  id: string
  templateId: string
  title: string
  content: string
  status: 'draft' | 'completed' | 'signed'
  createdAt: Date
  updatedAt: Date
}

export interface CreateDraftRequest {
  templateId: string
  title: string
}
