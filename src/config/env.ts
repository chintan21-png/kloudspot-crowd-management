export const env = {
  apiBaseUrl:
    import.meta.env.VITE_API_BASE_URL?.trim() ||
    'https://hiring-dev.internal.kloudspot.com',
  defaultSiteId:
    import.meta.env.VITE_SITE_ID?.trim() || 'avenue-mall',
} as const
