import type { ContractPreview, ExportOptions } from '../types'
import { sampleContract } from '../data/mockData'
import { logger } from '@/services/logger'

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

export const previewApi = {
  // Get contract by ID
  async getContract(contractId: string): Promise<ContractPreview> {
    await delay(500)
    // In real app, fetch from server
    return {
      ...sampleContract,
      id: contractId
    }
  },

  // Update contract content
  async updateContract(contractId: string, content: string): Promise<{ success: boolean }> {
    await delay(800)
    logger.debug('Updating contract', 'previewApi', { contractId, contentLength: content.length })
    return { success: true }
  },

  // Export contract to file
  async exportContract(
    contractId: string,
    options: ExportOptions
  ): Promise<{ success: boolean; downloadUrl: string; message: string }> {
    await delay(1500)
    const formatName = options.format === 'pdf' ? 'PDF' : 'Word'
    return {
      success: true,
      downloadUrl: `/downloads/${contractId}.${options.format}`,
      message: `Đã xuất hợp đồng thành công dưới dạng ${formatName}`
    }
  },

  // Save contract as draft
  async saveDraft(
    contractId: string,
    content: string
  ): Promise<{ success: boolean; message: string }> {
    await delay(500)
    logger.debug('Saving draft', 'previewApi', { contractId, contentLength: content.length })
    return {
      success: true,
      message: 'Đã lưu bản nháp thành công'
    }
  },

  // Submit contract for approval
  async submitForApproval(_contractId: string): Promise<{ success: boolean; message: string }> {
    await delay(800)
    return {
      success: true,
      message: 'Đã gửi hợp đồng để phê duyệt'
    }
  }
}
