import { useState, useCallback } from 'react'
import type { ComparisonResult, ComparisonHistoryItem, DiffChange } from '../types'
import { compareApi } from '../api/compareApi'

export function useCompare() {
  const [history, setHistory] = useState<ComparisonHistoryItem[]>([])
  const [currentComparison, setCurrentComparison] = useState<ComparisonResult | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isComparing, setIsComparing] = useState(false)
  const [isExporting, setIsExporting] = useState(false)
  const [currentChangeIndex, setCurrentChangeIndex] = useState(0)

  const loadHistory = useCallback(async () => {
    setIsLoading(true)
    try {
      const data = await compareApi.getHistory()
      setHistory(data)
    } finally {
      setIsLoading(false)
    }
  }, [])

  const loadComparison = useCallback(async (id: string) => {
    setIsLoading(true)
    try {
      const comparison = await compareApi.getComparison(id)
      setCurrentComparison(comparison)
      setCurrentChangeIndex(0)
    } finally {
      setIsLoading(false)
    }
  }, [])

  const compareDocuments = useCallback(async (originalFile: File, modifiedFile: File) => {
    setIsComparing(true)
    try {
      const result = await compareApi.compareDocuments(originalFile, modifiedFile)
      setCurrentComparison(result)
      setCurrentChangeIndex(0)
      return result
    } finally {
      setIsComparing(false)
    }
  }, [])

  const exportReport = useCallback(
    async (format: 'pdf' | 'docx') => {
      if (!currentComparison) return

      setIsExporting(true)
      try {
        const blob = await compareApi.exportReport(currentComparison.id, format)

        // Download the file
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `bao-cao-so-sanh.${format}`
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
        URL.revokeObjectURL(url)
      } finally {
        setIsExporting(false)
      }
    },
    [currentComparison]
  )

  const navigateChange = useCallback(
    (direction: 'prev' | 'next') => {
      if (!currentComparison) return

      const totalChanges = currentComparison.changes.length
      if (totalChanges === 0) return

      if (direction === 'prev') {
        setCurrentChangeIndex(prev => (prev > 0 ? prev - 1 : totalChanges - 1))
      } else {
        setCurrentChangeIndex(prev => (prev < totalChanges - 1 ? prev + 1 : 0))
      }
    },
    [currentComparison]
  )

  const getCurrentChange = useCallback((): DiffChange | null => {
    if (!currentComparison || currentComparison.changes.length === 0) {
      return null
    }
    return currentComparison.changes[currentChangeIndex]
  }, [currentComparison, currentChangeIndex])

  const deleteComparison = useCallback(
    async (id: string) => {
      await compareApi.deleteComparison(id)
      setHistory(prev => prev.filter(item => item.id !== id))
      if (currentComparison?.id === id) {
        setCurrentComparison(null)
      }
    },
    [currentComparison]
  )

  return {
    history,
    currentComparison,
    isLoading,
    isComparing,
    isExporting,
    currentChangeIndex,
    loadHistory,
    loadComparison,
    compareDocuments,
    exportReport,
    navigateChange,
    getCurrentChange,
    deleteComparison
  }
}
