import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { fetchEntryExitRecords } from '../../../api/analytics.api'

export interface EntryExitQueryParams {
  siteId: string | null
  fromUtc: number
  toUtc: number
  pageSize: number
  pageNumber: number
}

export function useEntryExitQuery(params: EntryExitQueryParams) {
  const { siteId, fromUtc, toUtc, pageSize, pageNumber } = params

  return useQuery({
    queryKey: [
      'analytics',
      'entry-exit',
      siteId,
      fromUtc,
      toUtc,
      pageSize,
      pageNumber,
    ],
    queryFn: () =>
      fetchEntryExitRecords({
        siteId: siteId ?? '',
        fromUtc,
        toUtc,
        pageSize,
        pageNumber,
      }),
    enabled: Boolean(siteId),
    placeholderData: keepPreviousData,
  })
}
