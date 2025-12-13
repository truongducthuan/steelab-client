import { useState, useCallback, useEffect } from 'react'
import type { ContractPreview, ExportOptions } from '../types'
import { previewApi } from '../api/previewApi'

export function usePreview(contractId?: string) {
  const [contract, setContract] = useState<ContractPreview | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isExporting, setIsExporting] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [editedContent, setEditedContent] = useState('')
  const [showExportModal, setShowExportModal] = useState(false)

  // Load contract on mount
  useEffect(() => {
    const loadContract = async () => {
      setIsLoading(true)
      try {
        const data = await previewApi.getContract(contractId || 'default')
        setContract(data)
        setEditedContent(data.content)
      } catch (error) {
        console.error('Failed to load contract:', error)
      } finally {
        setIsLoading(false)
      }
    }
    loadContract()
  }, [contractId])

  const startEditing = useCallback(() => {
    setIsEditing(true)
    if (contract) {
      setEditedContent(contract.content)
    }
  }, [contract])

  const cancelEditing = useCallback(() => {
    setIsEditing(false)
    if (contract) {
      setEditedContent(contract.content)
    }
  }, [contract])

  const saveChanges = useCallback(async () => {
    if (!contract) return

    setIsSaving(true)
    try {
      const result = await previewApi.updateContract(contract.id, editedContent)
      if (result.success) {
        setContract(prev =>
          prev ? { ...prev, content: editedContent, updatedAt: new Date() } : null
        )
        setIsEditing(false)
        alert('Đã lưu thay đổi thành công!')
      }
    } catch (error) {
      console.error('Failed to save changes:', error)
      alert('Có lỗi xảy ra khi lưu thay đổi')
    } finally {
      setIsSaving(false)
    }
  }, [contract, editedContent])

  const exportContract = useCallback(
    async (options: ExportOptions) => {
      if (!contract) return

      setIsExporting(true)
      try {
        const result = await previewApi.exportContract(contract.id, options)
        if (result.success) {
          alert(result.message)
          setShowExportModal(false)
        }
      } catch (error) {
        console.error('Failed to export contract:', error)
        alert('Có lỗi xảy ra khi xuất file')
      } finally {
        setIsExporting(false)
      }
    },
    [contract]
  )

  const saveDraft = useCallback(async () => {
    if (!contract) return

    setIsSaving(true)
    try {
      const result = await previewApi.saveDraft(
        contract.id,
        isEditing ? editedContent : contract.content
      )
      if (result.success) {
        alert(result.message)
      }
    } catch (error) {
      console.error('Failed to save draft:', error)
    } finally {
      setIsSaving(false)
    }
  }, [contract, isEditing, editedContent])

  const submitForApproval = useCallback(async () => {
    if (!contract) return

    try {
      const result = await previewApi.submitForApproval(contract.id)
      if (result.success) {
        setContract(prev => (prev ? { ...prev, status: 'reviewing' } : null))
        alert(result.message)
      }
    } catch (error) {
      console.error('Failed to submit for approval:', error)
    }
  }, [contract])

  return {
    // State
    contract,
    isLoading,
    isExporting,
    isSaving,
    isEditing,
    editedContent,
    showExportModal,

    // Actions
    startEditing,
    cancelEditing,
    saveChanges,
    setEditedContent,
    exportContract,
    saveDraft,
    submitForApproval,
    setShowExportModal
  }
}
