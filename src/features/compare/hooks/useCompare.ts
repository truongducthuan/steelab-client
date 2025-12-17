import { useState, useMemo } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import type { ComparisonResult, DiffChange } from '../types'
import { compareApi } from '../api/compareApi'

export const compareKeys = {
  all: ['compare'] as const,
  history: () => [...compareKeys.all, 'history'] as const,
  comparison: (id: string) => [...compareKeys.all, 'comparison', id] as const
}

export function useCompare() {
  const queryClient = useQueryClient()
  const [currentComparison, setCurrentComparison] = useState<ComparisonResult | null>(null)
  const [currentChangeIndex, setCurrentChangeIndex] = useState(0)

  // Query for comparison history
  const historyQuery = useQuery({
    queryKey: compareKeys.history(),
    queryFn: compareApi.getHistory
  })

  // Mutation for loading a comparison
  const loadComparisonMutation = useMutation({
    mutationFn: (id: string) => compareApi.getComparison(id),
    onSuccess: comparison => {
      setCurrentComparison(comparison)
      setCurrentChangeIndex(0)
    }
  })

  // Mutation for comparing documents
  const compareDocumentsMutation = useMutation({
    mutationFn: ({ originalFile, modifiedFile }: { originalFile: File; modifiedFile: File }) =>
      compareApi.compareDocuments(originalFile, modifiedFile),
    onSuccess: result => {
      setCurrentComparison(result)
      setCurrentChangeIndex(0)
      queryClient.invalidateQueries({ queryKey: compareKeys.history() })
    }
  })

  // Mutation for exporting report
  const exportReportMutation = useMutation({
    mutationFn: ({ comparisonId, format }: { comparisonId: string; format: 'pdf' | 'docx' }) =>
      compareApi.exportReport(comparisonId, format),
    onSuccess: (blob, { format }) => {
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `bao-cao-so-sanh.${format}`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
    }
  })

  // Mutation for deleting comparison
  const deleteComparisonMutation = useMutation({
    mutationFn: (id: string) => compareApi.deleteComparison(id),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: compareKeys.history() })
      if (currentComparison?.id === id) {
        setCurrentComparison(null)
      }
    }
  })

  const loadComparison = (id: string) => {
    loadComparisonMutation.mutate(id)
  }

  const compareDocuments = async (originalFile: File, modifiedFile: File) => {
    return compareDocumentsMutation.mutateAsync({ originalFile, modifiedFile })
  }

  const exportReport = (format: 'pdf' | 'docx') => {
    if (!currentComparison) return
    exportReportMutation.mutate({ comparisonId: currentComparison.id, format })
  }

  const navigateChange = (direction: 'prev' | 'next') => {
    if (!currentComparison) return

    const totalChanges = currentComparison.changes.length
    if (totalChanges === 0) return

    if (direction === 'prev') {
      setCurrentChangeIndex(prev => (prev > 0 ? prev - 1 : totalChanges - 1))
    } else {
      setCurrentChangeIndex(prev => (prev < totalChanges - 1 ? prev + 1 : 0))
    }
  }

  const getCurrentChange = useMemo((): DiffChange | null => {
    if (!currentComparison || currentComparison.changes.length === 0) {
      return null
    }
    return currentComparison.changes[currentChangeIndex]
  }, [currentComparison, currentChangeIndex])

  const deleteComparison = (id: string) => {
    deleteComparisonMutation.mutate(id)
  }

  return {
    history: historyQuery.data ?? [],
    currentComparison,
    isLoading: historyQuery.isLoading || loadComparisonMutation.isPending,
    isComparing: compareDocumentsMutation.isPending,
    isExporting: exportReportMutation.isPending,
    currentChangeIndex,
    loadHistory: () => queryClient.invalidateQueries({ queryKey: compareKeys.history() }),
    loadComparison,
    compareDocuments,
    exportReport,
    navigateChange,
    getCurrentChange,
    deleteComparison
  }
}
