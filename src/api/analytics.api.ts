import type {
  AnalyticsTimeRangeRequest,
  DemographicsPoint,
  DemographicsSeries,
  DwellResponse,
  EntryExitRequest,
  EntryExitResponse,
  FootfallResponse,
  OccupancyPoint,
  OccupancySeries,
  RawDemographicsBucket,
  RawDemographicsResponse,
  RawOccupancyBucket,
  RawOccupancyResponse,
} from '../types/analytics'
import { formatBucketTime } from '../utils/date'
import { apiClient } from './client'

function extractBuckets<T>(
  raw: unknown,
  candidateKeys: readonly string[],
): T[] {
  if (Array.isArray(raw)) {
    return raw as T[]
  }

  if (raw && typeof raw === 'object') {
    const record = raw as Record<string, unknown>
    for (const key of candidateKeys) {
      const value = record[key]
      if (Array.isArray(value)) {
        return value as T[]
      }
    }
  }

  return []
}

function pickFiniteNumber(...candidates: Array<unknown>): number {
  for (const candidate of candidates) {
    if (typeof candidate === 'number' && Number.isFinite(candidate)) {
      return candidate
    }
  }
  return 0
}

function resolveBucketTime(bucket: {
  utc?: number
  timestamp?: number
  time?: number | string
  local?: string
  hour?: string | number
}) {
  return formatBucketTime(
    bucket.utc ?? bucket.timestamp ?? bucket.time ?? bucket.local,
    bucket.hour !== undefined ? String(bucket.hour) : undefined,
  )
}

export function normalizeOccupancyResponse(
  raw: RawOccupancyResponse,
): OccupancySeries {
  const buckets = extractBuckets<RawOccupancyBucket>(raw, [
    'buckets',
    'data',
    'occupancy',
    'records',
    'items',
  ])

  const points: OccupancyPoint[] = buckets
    .map((bucket) => {
      const { timestamp, label } = resolveBucketTime(bucket)
      const occupancy = Math.max(
        0,
        Math.round(
          pickFiniteNumber(
            bucket.avg,
            bucket.occupancy,
            bucket.count,
            bucket.value,
            bucket.total,
          ),
        ),
      )
      return { timestamp, label, occupancy }
    })
    .sort((a, b) => a.timestamp - b.timestamp)

  const latest = points.length > 0 ? points[points.length - 1] : null

  return {
    points,
    latestOccupancy: latest ? latest.occupancy : 0,
    latestTimestamp: latest && latest.timestamp > 0 ? latest.timestamp : null,
  }
}

export function normalizeDemographicsResponse(
  raw: RawDemographicsResponse,
): DemographicsSeries {
  const buckets = extractBuckets<RawDemographicsBucket>(raw, [
    'buckets',
    'data',
    'demographics',
    'records',
    'items',
  ])

  const points: DemographicsPoint[] = buckets
    .map((bucket) => {
      const { timestamp, label } = resolveBucketTime(bucket)
      const male = Math.max(
        0,
        Math.round(pickFiniteNumber(bucket.male, bucket.maleCount, bucket.males)),
      )
      const female = Math.max(
        0,
        Math.round(
          pickFiniteNumber(bucket.female, bucket.femaleCount, bucket.females),
        ),
      )
      return {
        timestamp,
        label,
        male,
        female,
        total: male + female,
      }
    })
    .sort((a, b) => a.timestamp - b.timestamp)

  const totalMale = points.reduce((sum, item) => sum + item.male, 0)
  const totalFemale = points.reduce((sum, item) => sum + item.female, 0)

  return {
    points,
    totalMale,
    totalFemale,
    totalCount: totalMale + totalFemale,
  }
}

export async function fetchDwellAnalytics(
  payload: AnalyticsTimeRangeRequest,
): Promise<DwellResponse> {
  const { data } = await apiClient.post<DwellResponse>(
    '/api/analytics/dwell',
    payload,
  )
  return data
}

export async function fetchFootfallAnalytics(
  payload: AnalyticsTimeRangeRequest,
): Promise<FootfallResponse> {
  const { data } = await apiClient.post<FootfallResponse>(
    '/api/analytics/footfall',
    payload,
  )
  return data
}

export async function fetchOccupancyAnalytics(
  payload: AnalyticsTimeRangeRequest,
): Promise<OccupancySeries> {
  const { data } = await apiClient.post<RawOccupancyResponse>(
    '/api/analytics/occupancy',
    payload,
  )
  return normalizeOccupancyResponse(data)
}

export async function fetchDemographicsAnalytics(
  payload: AnalyticsTimeRangeRequest,
): Promise<DemographicsSeries> {
  const { data } = await apiClient.post<RawDemographicsResponse>(
    '/api/analytics/demographics',
    payload,
  )
  return normalizeDemographicsResponse(data)
}

export async function fetchEntryExitRecords(
  payload: EntryExitRequest,
): Promise<EntryExitResponse> {
  const { data } = await apiClient.post<EntryExitResponse>(
    '/api/analytics/entry-exit',
    payload,
  )
  return data
}
