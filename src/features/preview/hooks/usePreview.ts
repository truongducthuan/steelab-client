import { useState, useEffect } from 'react'
import { useQuery, useMutation } from '@tanstack/react-query'
import type { ExportOptions } from '../types'
import { previewApi } from '../api/previewApi'
import { logger } from '@/services/logger'

export const previewKeys = {
  all: ['preview'] as const,
  contract: (id: string) => [...previewKeys.all, 'contract', id] as const
}

export function usePreview(contractId?: string) {
  const [isEditing, setIsEditing] = useState(false)
  const [editedContent, setEditedContent] = useState('')
  const [showExportModal, setShowExportModal] = useState(false)

  const effectiveContractId = contractId || 'default'

  // Query for contract
  const contractQuery = useQuery({
    queryKey: previewKeys.contract(effectiveContractId),
    queryFn: () => previewApi.getContract(effectiveContractId)
  })

  // Sync editedContent with contract content
  useEffect(() => {
    if (contractQuery.data?.content) {
      setEditedContent(contractQuery.data.content)
    }
  }, [contractQuery.data?.content])

  // Mutation for saving changes
  const saveChangesMutation = useMutation({
    mutationFn: () => {
      if (!contractQuery.data) throw new Error('No contract loaded')
      return previewApi.updateContract(contractQuery.data.id, editedContent)
    },
    onSuccess: result => {
      if (result.success) {
        setIsEditing(false)
        alert('Đã lưu thay đổi thành công!')
      }
    },
    onError: error => {
      logger.error('Failed to save changes', 'usePreview', error)
      alert('Có lỗi xảy ra khi lưu thay đổi')
    }
  })

  // Mutation for exporting contract
  const exportContractMutation = useMutation({
    mutationFn: (options: ExportOptions) => {
      if (!contractQuery.data) throw new Error('No contract loaded')
      return previewApi.exportContract(contractQuery.data.id, options)
    },
    onSuccess: result => {
      if (result.success) {
        alert(result.message)
        setShowExportModal(false)
      }
    },
    onError: error => {
      logger.error('Failed to export contract', 'usePreview', error)
      alert('Có lỗi xảy ra khi xuất file')
    }
  })

  // Mutation for saving draft
  const saveDraftMutation = useMutation({
    mutationFn: () => {
      if (!contractQuery.data) throw new Error('No contract loaded')
      const content = isEditing ? editedContent : contractQuery.data.content
      return previewApi.saveDraft(contractQuery.data.id, content)
    },
    onSuccess: result => {
      if (result.success) {
        alert(result.message)
      }
    },
    onError: error => {
      logger.error('Failed to save draft', 'usePreview', error)
    }
  })

  // Mutation for submitting for approval
  const submitForApprovalMutation = useMutation({
    mutationFn: () => {
      if (!contractQuery.data) throw new Error('No contract loaded')
      return previewApi.submitForApproval(contractQuery.data.id)
    },
    onSuccess: result => {
      if (result.success) {
        alert(result.message)
      }
    },
    onError: error => {
      logger.error('Failed to submit for approval', 'usePreview', error)
    }
  })

  const startEditing = () => {
    setIsEditing(true)
    if (contractQuery.data) {
      setEditedContent(contractQuery.data.content)
    }
  }

  const cancelEditing = () => {
    setIsEditing(false)
    if (contractQuery.data) {
      setEditedContent(contractQuery.data.content)
    }
  }

  const saveChanges = () => {
    saveChangesMutation.mutate()
  }

  const exportContract = (options: ExportOptions) => {
    exportContractMutation.mutate(options)
  }

  const saveDraft = () => {
    saveDraftMutation.mutate()
  }

  const submitForApproval = () => {
    submitForApprovalMutation.mutate()
  }

  return {
    // State
    contract: contractQuery.data ?? null,
    isLoading: contractQuery.isLoading,
    isExporting: exportContractMutation.isPending,
    isSaving: saveChangesMutation.isPending || saveDraftMutation.isPending,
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
