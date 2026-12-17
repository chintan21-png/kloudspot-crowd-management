import { useQuery } from '@tanstack/react-query'
import {
  useCallback,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { fetchSiteById, fetchSites } from '../api/sites.api'
import { env } from '../config/env'
import { useAuth } from '../hooks/useAuth'
import type { Site } from '../types/site'
import { SiteContext } from './siteContextValue'

const SELECTED_SITE_STORAGE_KEY = 'kloudspot_selected_site_id'

function getStoredSiteId(): string | null {
  try {
    return localStorage.getItem(SELECTED_SITE_STORAGE_KEY)
  } catch {
    return null
  }
}

function saveStoredSiteId(siteId: string): void {
  try {
    localStorage.setItem(SELECTED_SITE_STORAGE_KEY, siteId)
  } catch {
    // Storage may be unavailable in restricted contexts
  }
}

interface SiteProviderProps {
  children: ReactNode
}

export function SiteProvider({ children }: SiteProviderProps) {
  const { isAuthenticated } = useAuth()
  const [storedSiteId, setStoredSiteId] = useState<string | null>(() =>
    getStoredSiteId(),
  )

  const sitesQuery = useQuery({
    queryKey: ['sites'],
    queryFn: fetchSites,
    enabled: isAuthenticated,
    staleTime: 5 * 60 * 1000,
  })

  const sites = useMemo<Site[]>(
    () => (isAuthenticated ? (sitesQuery.data ?? []) : []),
    [isAuthenticated, sitesQuery.data],
  )

  const selectedSiteId = useMemo<string | null>(() => {
    if (!isAuthenticated || sites.length === 0) {
      return null
    }

    if (storedSiteId && sites.some((site) => site.siteId === storedSiteId)) {
      return storedSiteId
    }

    if (
      env.defaultSiteId &&
      sites.some((site) => site.siteId === env.defaultSiteId)
    ) {
      return env.defaultSiteId
    }

    return sites[0].siteId
  }, [isAuthenticated, sites, storedSiteId])

  const siteDetailsQuery = useQuery({
    queryKey: ['sites', 'detail', selectedSiteId],
    queryFn: () => fetchSiteById(selectedSiteId!),
    enabled: isAuthenticated && Boolean(selectedSiteId),
    staleTime: 5 * 60 * 1000,
  })

  const selectedSite = useMemo<Site | null>(() => {
    if (!selectedSiteId) return null
    if (siteDetailsQuery.data?.siteId === selectedSiteId) {
      return siteDetailsQuery.data
    }
    return sites.find((site) => site.siteId === selectedSiteId) ?? null
  }, [selectedSiteId, siteDetailsQuery.data, sites])

  const setSelectedSiteId = useCallback((siteId: string) => {
    saveStoredSiteId(siteId)
    setStoredSiteId(siteId)
  }, [])

  const value = useMemo(
    () => ({
      sites,
      selectedSite,
      selectedSiteId,
      setSelectedSiteId,
      isLoadingSites: sitesQuery.isLoading,
      isLoadingSiteDetails: siteDetailsQuery.isLoading,
      sitesError: sitesQuery.error,
    }),
    [
      sites,
      selectedSite,
      selectedSiteId,
      setSelectedSiteId,
      sitesQuery.isLoading,
      siteDetailsQuery.isLoading,
      sitesQuery.error,
    ],
  )

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>
}
