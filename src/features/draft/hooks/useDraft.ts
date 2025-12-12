import { useState, useCallback, useEffect } from 'react'
import type { ContractTemplate, DraftDocument } from '../types'
import { draftApi } from '../api/draftApi'

export function useDraft() {
  const [templates, setTemplates] = useState<ContractTemplate[]>([])
  const [recentDrafts, setRecentDrafts] = useState<DraftDocument[]>([])
  const [selectedTemplate, setSelectedTemplate] = useState<ContractTemplate | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isCreating, setIsCreating] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [filteredTemplates, setFilteredTemplates] = useState<ContractTemplate[]>([])

  const loadTemplates = useCallback(async () => {
    setIsLoading(true)
    try {
      const [templatesData, draftsData] = await Promise.all([
        draftApi.getTemplates(),
        draftApi.getRecentDrafts()
      ])
      setTemplates(templatesData)
      setFilteredTemplates(templatesData)
      setRecentDrafts(draftsData)
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    loadTemplates()
  }, [loadTemplates])

  const searchTemplates = useCallback(
    async (query: string) => {
      setSearchQuery(query)
      if (!query.trim()) {
        setFilteredTemplates(templates)
        return
      }
      const results = await draftApi.searchTemplates(query)
      setFilteredTemplates(results)
    },
    [templates]
  )

  const selectTemplate = useCallback(async (id: string) => {
    const template = await draftApi.getTemplate(id)
    setSelectedTemplate(template)
    return template
  }, [])

  const createDraft = useCallback(async (templateId: string, title?: string) => {
    setIsCreating(true)
    try {
      const draft = await draftApi.createDraft({
        templateId,
        title: title || ''
      })
      setRecentDrafts(prev => [draft, ...prev])
      return draft
    } finally {
      setIsCreating(false)
    }
  }, [])

  const deleteDraft = useCallback(async (id: string) => {
    const success = await draftApi.deleteDraft(id)
    if (success) {
      setRecentDrafts(prev => prev.filter(d => d.id !== id))
    }
    return success
  }, [])

  const getPopularTemplates = useCallback(async () => {
    return draftApi.getPopularTemplates(4)
  }, [])

  return {
    templates,
    filteredTemplates,
    recentDrafts,
    selectedTemplate,
    isLoading,
    isCreating,
    searchQuery,
    loadTemplates,
    searchTemplates,
    selectTemplate,
    createDraft,
    deleteDraft,
    getPopularTemplates,
    setSelectedTemplate
  }
}
