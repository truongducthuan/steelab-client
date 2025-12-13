export type ContractStatus = 'draft' | 'reviewing' | 'approved' | 'signed'

export interface ContractPreview {
  id: string
  contractNumber: string
  contractType: string
  title: string
  status: ContractStatus
  content: string
  createdAt: Date
  updatedAt: Date
  partyA: PartyInfo
  partyB: PartyInfo
}

export interface PartyInfo {
  name: string
  address: string
  representative: string
  position: string
}

export interface ExportOptions {
  format: 'pdf' | 'docx'
  includeWatermark: boolean
  includeSignature: boolean
}
