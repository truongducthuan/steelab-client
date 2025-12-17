import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import type { ContractTemplate } from '../types'
import { draftApi } from '../api/draftApi'

export const draftKeys = {
  all: ['draft'] as const,
  templates: () => [...draftKeys.all, 'templates'] as const,
  template: (id: string) => [...draftKeys.all, 'template', id] as const,
  recentDrafts: () => [...draftKeys.all, 'recentDrafts'] as const,
  searchTemplates: (query: string) => [...draftKeys.all, 'search', query] as const,
  popularTemplates: () => [...draftKeys.all, 'popular'] as const
}

export function useDraft() {
  const queryClient = useQueryClient()
  const [selectedTemplate, setSelectedTemplate] = useState<ContractTemplate | null>(null)
  const [searchQuery, setSearchQuery] = useState('')

  // Query for templates
  const templatesQuery = useQuery({
    queryKey: draftKeys.templates(),
    queryFn: draftApi.getTemplates
  })

  // Query for recent drafts
  const recentDraftsQuery = useQuery({
    queryKey: draftKeys.recentDrafts(),
    queryFn: draftApi.getRecentDrafts
  })

  // Query for search results
  const searchTemplatesQuery = useQuery({
    queryKey: draftKeys.searchTemplates(searchQuery),
    queryFn: () => draftApi.searchTemplates(searchQuery),
    enabled: searchQuery.trim().length > 0
  })

  // Query for popular templates
  const popularTemplatesQuery = useQuery({
    queryKey: draftKeys.popularTemplates(),
    queryFn: () => draftApi.getPopularTemplates(4)
  })

  // Mutation for selecting a template
  const selectTemplateMutation = useMutation({
    mutationFn: (id: string) => draftApi.getTemplate(id),
    onSuccess: template => {
      setSelectedTemplate(template)
    }
  })

  // Mutation for creating a draft
  const createDraftMutation = useMutation({
    mutationFn: ({ templateId, title }: { templateId: string; title?: string }) =>
      draftApi.createDraft({ templateId, title: title || '' }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: draftKeys.recentDrafts() })
    }
  })

  // Mutation for deleting a draft
  const deleteDraftMutation = useMutation({
    mutationFn: (id: string) => draftApi.deleteDraft(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: draftKeys.recentDrafts() })
    }
  })

  const searchTemplates = (query: string) => {
    setSearchQuery(query)
  }

  const selectTemplate = async (id: string) => {
    return selectTemplateMutation.mutateAsync(id)
  }

  const createDraft = async (templateId: string, title?: string) => {
    return createDraftMutation.mutateAsync({ templateId, title })
  }

  const deleteDraft = async (id: string) => {
    return deleteDraftMutation.mutateAsync(id)
  }

  // Computed filtered templates
  const filteredTemplates = searchQuery.trim()
    ? (searchTemplatesQuery.data ?? [])
    : (templatesQuery.data ?? [])

  return {
    templates: templatesQuery.data ?? [],
    filteredTemplates,
    recentDrafts: recentDraftsQuery.data ?? [],
    selectedTemplate,
    isLoading: templatesQuery.isLoading || recentDraftsQuery.isLoading,
    isCreating: createDraftMutation.isPending,
    searchQuery,
    loadTemplates: () => {
      queryClient.invalidateQueries({ queryKey: draftKeys.templates() })
      queryClient.invalidateQueries({ queryKey: draftKeys.recentDrafts() })
    },
    searchTemplates,
    selectTemplate,
    createDraft,
    deleteDraft,
    getPopularTemplates: () => popularTemplatesQuery.data ?? [],
    setSelectedTemplate
  }
}
