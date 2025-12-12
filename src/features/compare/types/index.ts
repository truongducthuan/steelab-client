export type ChangeType = 'added' | 'removed' | 'modified'

export interface TextSegment {
  text: string
  changeType?: ChangeType
}

export interface DocumentClause {
  id: string
  title: string
  segments: TextSegment[]
}

export interface ContractDocument {
  id: string
  fileName: string
  title: string
  clauses: DocumentClause[]
  uploadedAt: Date
}

export interface DiffChange {
  id: string
  type: ChangeType
  clauseId: string
  originalText?: string
  modifiedText?: string
  description: string
}

export interface ComparisonResult {
  id: string
  title: string
  originalDocument: ContractDocument
  modifiedDocument: ContractDocument
  changes: DiffChange[]
  summary: {
    added: number
    removed: number
    modified: number
  }
  createdAt: Date
}

export interface ComparisonHistoryItem {
  id: string
  title: string
  originalFileName: string
  modifiedFileName: string
  totalChanges: number
  createdAt: Date
}
