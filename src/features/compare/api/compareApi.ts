import type { ComparisonResult, ComparisonHistoryItem } from '../types'
import { mockComparisonResult, mockComparisonHistory, getComparisonById } from '../data/mockData'

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

export const compareApi = {
  // Get comparison history
  async getHistory(): Promise<ComparisonHistoryItem[]> {
    await delay(300)
    return mockComparisonHistory
  },

  // Get a comparison result by ID
  async getComparison(id: string): Promise<ComparisonResult | null> {
    await delay(400)
    return getComparisonById(id)
  },

  // Upload and compare two documents
  async compareDocuments(originalFile: File, modifiedFile: File): Promise<ComparisonResult> {
    await delay(1500) // Simulate processing time

    // In a real app, this would upload files and get comparison from server
    // For now, return mock data
    return {
      ...mockComparisonResult,
      id: `compare-${Date.now()}`,
      originalDocument: {
        ...mockComparisonResult.originalDocument,
        fileName: originalFile.name
      },
      modifiedDocument: {
        ...mockComparisonResult.modifiedDocument,
        fileName: modifiedFile.name
      },
      createdAt: new Date()
    }
  },

  // Export comparison report
  async exportReport(comparisonId: string, format: 'pdf' | 'docx'): Promise<Blob> {
    await delay(1000)

    // In a real app, this would generate and return the actual file
    // For now, return a mock blob
    const content = `Báo cáo so sánh hợp đồng - ID: ${comparisonId}\nĐịnh dạng: ${format}`
    return new Blob([content], { type: 'text/plain' })
  },

  // Delete a comparison from history
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async deleteComparison(id: string): Promise<boolean> {
    await delay(300)
    return true
  }
}
