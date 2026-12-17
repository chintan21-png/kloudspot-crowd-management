export interface AnalyticsTimeRangeRequest {
  siteId: string
  fromUtc: number
  toUtc: number
}

export interface DwellResponse {
  siteId: string
  fromUtc: number
  toUtc: number
  avgDwellMinutes: number
  dwellRecords: number
}

export interface FootfallResponse {
  siteId: string
  fromUtc: number
  toUtc: number
  footfall: number
}

export interface RawOccupancyBucket {
  utc?: number
  timestamp?: number
  time?: number | string
  local?: string
  hour?: string | number
  avg?: number
  count?: number
  occupancy?: number
  value?: number
  total?: number
}

export type RawOccupancyResponse =
  | RawOccupancyBucket[]
  | {
      siteId?: string
      fromUtc?: number
      toUtc?: number
      buckets?: RawOccupancyBucket[]
      data?: RawOccupancyBucket[]
      occupancy?: RawOccupancyBucket[]
      records?: RawOccupancyBucket[]
      items?: RawOccupancyBucket[]
    }

export interface OccupancyPoint {
  timestamp: number
  label: string
  occupancy: number
}

export interface OccupancySeries {
  points: OccupancyPoint[]
  latestOccupancy: number
  latestTimestamp: number | null
}

export interface RawDemographicsBucket {
  utc?: number
  timestamp?: number
  time?: number | string
  local?: string
  hour?: string | number
  male?: number
  maleCount?: number
  males?: number
  female?: number
  femaleCount?: number
  females?: number
}

export type RawDemographicsResponse =
  | RawDemographicsBucket[]
  | {
      siteId?: string
      fromUtc?: number
      toUtc?: number
      buckets?: RawDemographicsBucket[]
      data?: RawDemographicsBucket[]
      demographics?: RawDemographicsBucket[]
      records?: RawDemographicsBucket[]
      items?: RawDemographicsBucket[]
    }

export interface DemographicsPoint {
  timestamp: number
  label: string
  male: number
  female: number
  total: number
}

export interface DemographicsSeries {
  points: DemographicsPoint[]
  totalMale: number
  totalFemale: number
  totalCount: number
}

export interface EntryExitRequest {
  siteId: string
  fromUtc: number
  toUtc: number
  pageSize: number
  pageNumber: number
}

export interface EntryExitRecord {
  personId: string
  personName: string
  gender?: string
  sex?: string
  zoneId: string
  zoneName: string
  severity: string
  entryUtc: number
  entryLocal: string
  exitUtc: number
  exitLocal: string
  dwellMinutes: number
}

export interface EntryExitResponse {
  siteId: string
  totalRecords: number
  totalPages: number
  pageNumber: number
  pageSize: number
  records: EntryExitRecord[]
}
