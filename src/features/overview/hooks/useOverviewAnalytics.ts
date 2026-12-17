import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useCallback } from 'react'
import {
  fetchDemographicsAnalytics,
  fetchDwellAnalytics,
  fetchFootfallAnalytics,
  fetchOccupancyAnalytics,
} from '../../../api/analytics.api'

const OVERVIEW_REFETCH_INTERVAL_MS = 30_000

export interface OverviewQueryRange {
  siteId: string | null
  fromUtc: number
  toUtc: number
  yesterdayFromUtc: number
  yesterdayToUtc: number
  isToday: boolean
}

export function useOverviewAnalytics(range: OverviewQueryRange) {
  const queryClient = useQueryClient()
  const {
    siteId,
    fromUtc,
    toUtc,
    yesterdayFromUtc,
    yesterdayToUtc,
    isToday,
  } = range

  const enabled = Boolean(siteId)
  const refetchInterval =
    enabled && isToday ? OVERVIEW_REFETCH_INTERVAL_MS : false

  const activePayload = {
    siteId: siteId ?? '',
    fromUtc,
    toUtc,
  }

  const yesterdayPayload = {
    siteId: siteId ?? '',
    fromUtc: yesterdayFromUtc,
    toUtc: yesterdayToUtc,
  }

  const dwellQuery = useQuery({
    queryKey: ['analytics', 'dwell', siteId, fromUtc, toUtc],
    queryFn: () => fetchDwellAnalytics(activePayload),
    enabled,
    refetchInterval,
  })

  const footfallQuery = useQuery({
    queryKey: ['analytics', 'footfall', siteId, fromUtc, toUtc],
    queryFn: () => fetchFootfallAnalytics(activePayload),
    enabled,
    refetchInterval,
  })

  const occupancyQuery = useQuery({
    queryKey: ['analytics', 'occupancy', siteId, fromUtc, toUtc],
    queryFn: () => fetchOccupancyAnalytics(activePayload),
    enabled,
    refetchInterval,
  })

  const demographicsQuery = useQuery({
    queryKey: ['analytics', 'demographics', siteId, fromUtc, toUtc],
    queryFn: () => fetchDemographicsAnalytics(activePayload),
    enabled,
    refetchInterval,
  })

  const yesterdayDwellQuery = useQuery({
    queryKey: ['analytics', 'dwell', siteId, yesterdayFromUtc, yesterdayToUtc],
    queryFn: () => fetchDwellAnalytics(yesterdayPayload),
    enabled,
    staleTime: 5 * 60 * 1000,
  })

  const yesterdayFootfallQuery = useQuery({
    queryKey: [
      'analytics',
      'footfall',
      siteId,
      yesterdayFromUtc,
      yesterdayToUtc,
    ],
    queryFn: () => fetchFootfallAnalytics(yesterdayPayload),
    enabled,
    staleTime: 5 * 60 * 1000,
  })

  const yesterdayOccupancyQuery = useQuery({
    queryKey: [
      'analytics',
      'occupancy',
      siteId,
      yesterdayFromUtc,
      yesterdayToUtc,
    ],
    queryFn: () => fetchOccupancyAnalytics(yesterdayPayload),
    enabled,
    staleTime: 5 * 60 * 1000,
  })

  const isFetchingAny =
    dwellQuery.isFetching ||
    footfallQuery.isFetching ||
    occupancyQuery.isFetching ||
    demographicsQuery.isFetching

  const refreshAll = useCallback(() => {
    void queryClient.invalidateQueries({ queryKey: ['analytics'] })
  }, [queryClient])

  return {
    dwellQuery,
    footfallQuery,
    occupancyQuery,
    demographicsQuery,
    yesterdayDwellQuery,
    yesterdayFootfallQuery,
    yesterdayOccupancyQuery,
    isFetchingAny,
    refreshAll,
  }
}
