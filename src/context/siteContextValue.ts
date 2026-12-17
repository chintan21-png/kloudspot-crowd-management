import { createContext } from 'react'
import type { SiteContextValue } from '../types/site'

export const SiteContext = createContext<SiteContextValue | undefined>(
  undefined,
)
