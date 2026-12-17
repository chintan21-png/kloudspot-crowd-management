export interface SiteZone {
  zoneId: string
  name: string
  securityLevel: 'high' | 'medium' | 'low' | string
}

export interface Site {
  siteId: string
  name: string
  city: string
  country: string
  timezone: string
  zones: SiteZone[]
}

export interface SiteContextValue {
  sites: Site[]
  selectedSite: Site | null
  selectedSiteId: string | null
  setSelectedSiteId: (siteId: string) => void
  isLoadingSites: boolean
  isLoadingSiteDetails: boolean
  sitesError: unknown
}
