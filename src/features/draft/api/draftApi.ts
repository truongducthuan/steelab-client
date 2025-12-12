import type { ContractTemplate, DraftDocument, CreateDraftRequest } from '../types'
import { contractTemplates, recentDrafts } from '../data/mockData'

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

// In-memory storage for drafts
const drafts: DraftDocument[] = [...recentDrafts]

export const draftApi = {
  // Get all templates
  async getTemplates(): Promise<ContractTemplate[]> {
    await delay(300)
    return contractTemplates
  },

  // Search templates
  async searchTemplates(query: string): Promise<ContractTemplate[]> {
    await delay(200)
    if (!query.trim()) {
      return contractTemplates
    }
    const lowerQuery = query.toLowerCase()
    return contractTemplates.filter(
      t =>
        t.name.toLowerCase().includes(lowerQuery) ||
        t.description.toLowerCase().includes(lowerQuery)
    )
  },

  // Get template by ID
  async getTemplate(id: string): Promise<ContractTemplate | null> {
    await delay(200)
    return contractTemplates.find(t => t.id === id) || null
  },

  // Get recent drafts
  async getRecentDrafts(): Promise<DraftDocument[]> {
    await delay(200)
    return drafts.sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime())
  },

  // Create a new draft from template
  async createDraft(request: CreateDraftRequest): Promise<DraftDocument> {
    await delay(400)
    const template = contractTemplates.find(t => t.id === request.templateId)
    if (!template) {
      throw new Error('Template not found')
    }

    const newDraft: DraftDocument = {
      id: `draft-${Date.now()}`,
      templateId: request.templateId,
      title: request.title || `${template.name} - Bản nháp mới`,
      content: '',
      status: 'draft',
      createdAt: new Date(),
      updatedAt: new Date()
    }

    drafts.push(newDraft)
    return newDraft
  },

  // Get draft by ID
  async getDraft(id: string): Promise<DraftDocument | null> {
    await delay(200)
    return drafts.find(d => d.id === id) || null
  },

  // Update draft
  async updateDraft(id: string, updates: Partial<DraftDocument>): Promise<DraftDocument | null> {
    await delay(300)
    const index = drafts.findIndex(d => d.id === id)
    if (index === -1) return null

    drafts[index] = {
      ...drafts[index],
      ...updates,
      updatedAt: new Date()
    }
    return drafts[index]
  },

  // Delete draft
  async deleteDraft(id: string): Promise<boolean> {
    await delay(200)
    const index = drafts.findIndex(d => d.id === id)
    if (index === -1) return false
    drafts.splice(index, 1)
    return true
  },

  // Get templates by category
  async getTemplatesByCategory(category: string): Promise<ContractTemplate[]> {
    await delay(200)
    return contractTemplates.filter(t => t.category === category)
  },

  // Get popular templates
  async getPopularTemplates(limit = 4): Promise<ContractTemplate[]> {
    await delay(200)
    return [...contractTemplates].sort((a, b) => b.usageCount - a.usageCount).slice(0, limit)
  }
}
