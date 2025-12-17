import { renderHook, waitFor, act } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { useDraft, draftKeys } from './useDraft'
import { createWrapper } from '@/test/setup'
import { draftApi } from '../api/draftApi'

// Mock the API
vi.mock('../api/draftApi', () => ({
  draftApi: {
    getTemplates: vi.fn(),
    getRecentDrafts: vi.fn(),
    searchTemplates: vi.fn(),
    getTemplate: vi.fn(),
    createDraft: vi.fn(),
    deleteDraft: vi.fn(),
    getPopularTemplates: vi.fn()
  }
}))

const mockTemplates = [
  {
    id: 'template-1',
    name: 'Hợp đồng lao động',
    description: 'Template cho hợp đồng lao động',
    category: 'labor',
    usageCount: 100
  },
  {
    id: 'template-2',
    name: 'Hợp đồng mua bán',
    description: 'Template cho hợp đồng mua bán',
    category: 'sales',
    usageCount: 50
  }
]

const mockDrafts = [
  {
    id: 'draft-1',
    templateId: 'template-1',
    title: 'Bản nháp 1',
    content: '',
    status: 'draft',
    createdAt: new Date(),
    updatedAt: new Date()
  }
]

describe('useDraft', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.mocked(draftApi.getTemplates).mockResolvedValue(mockTemplates)
    vi.mocked(draftApi.getRecentDrafts).mockResolvedValue(mockDrafts)
    vi.mocked(draftApi.getPopularTemplates).mockResolvedValue(mockTemplates.slice(0, 1))
  })

  it('should load templates and drafts on mount', async () => {
    const { result } = renderHook(() => useDraft(), {
      wrapper: createWrapper()
    })

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false)
    })

    expect(result.current.templates).toEqual(mockTemplates)
    expect(result.current.recentDrafts).toEqual(mockDrafts)
  })

  it('should have correct initial state', () => {
    const { result } = renderHook(() => useDraft(), {
      wrapper: createWrapper()
    })

    expect(result.current.selectedTemplate).toBeNull()
    expect(result.current.searchQuery).toBe('')
    expect(result.current.isCreating).toBe(false)
  })

  it('should search templates', async () => {
    const searchResults = [mockTemplates[0]]
    vi.mocked(draftApi.searchTemplates).mockResolvedValue(searchResults)

    const { result } = renderHook(() => useDraft(), {
      wrapper: createWrapper()
    })

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false)
    })

    act(() => {
      result.current.searchTemplates('lao động')
    })

    expect(result.current.searchQuery).toBe('lao động')

    await waitFor(() => {
      expect(result.current.filteredTemplates).toEqual(searchResults)
    })
  })

  it('should select a template', async () => {
    vi.mocked(draftApi.getTemplate).mockResolvedValue(mockTemplates[0])

    const { result } = renderHook(() => useDraft(), {
      wrapper: createWrapper()
    })

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false)
    })

    await act(async () => {
      await result.current.selectTemplate('template-1')
    })

    expect(result.current.selectedTemplate).toEqual(mockTemplates[0])
  })

  it('should create a draft', async () => {
    const newDraft = {
      id: 'draft-new',
      templateId: 'template-1',
      title: 'New Draft',
      content: '',
      status: 'draft',
      createdAt: new Date(),
      updatedAt: new Date()
    }
    vi.mocked(draftApi.createDraft).mockResolvedValue(newDraft)

    const { result } = renderHook(() => useDraft(), {
      wrapper: createWrapper()
    })

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false)
    })

    let createdDraft
    await act(async () => {
      createdDraft = await result.current.createDraft('template-1', 'New Draft')
    })

    expect(createdDraft).toEqual(newDraft)
    expect(draftApi.createDraft).toHaveBeenCalledWith({
      templateId: 'template-1',
      title: 'New Draft'
    })
  })

  it('should delete a draft', async () => {
    vi.mocked(draftApi.deleteDraft).mockResolvedValue(true)

    const { result } = renderHook(() => useDraft(), {
      wrapper: createWrapper()
    })

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false)
    })

    await act(async () => {
      await result.current.deleteDraft('draft-1')
    })

    expect(draftApi.deleteDraft).toHaveBeenCalledWith('draft-1')
  })

  it('should have correct query keys', () => {
    expect(draftKeys.all).toEqual(['draft'])
    expect(draftKeys.templates()).toEqual(['draft', 'templates'])
    expect(draftKeys.template('123')).toEqual(['draft', 'template', '123'])
    expect(draftKeys.recentDrafts()).toEqual(['draft', 'recentDrafts'])
    expect(draftKeys.searchTemplates('test')).toEqual(['draft', 'search', 'test'])
    expect(draftKeys.popularTemplates()).toEqual(['draft', 'popular'])
  })
})
