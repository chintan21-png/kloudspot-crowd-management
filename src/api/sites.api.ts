import type { Site } from '../types/site'
import { apiClient } from './client'

export async function fetchSites(): Promise<Site[]> {
  const { data } = await apiClient.get<Site[]>('/api/sites')
  return Array.isArray(data) ? data : []
}

export async function fetchSiteById(siteId: string): Promise<Site> {
  const { data } = await apiClient.get<Site>(
    `/api/sites/${encodeURIComponent(siteId)}`,
  )
  return data
}
