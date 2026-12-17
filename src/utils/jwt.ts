import type { AuthUser } from '../types/auth'

const TOKEN_STORAGE_KEY = 'kloudspot_auth_token'

interface JwtPayload {
  sub?: string | number
  email?: string
  name?: string
  role?: string
  exp?: number
}

function decodeBase64Url(segment: string): string {
  const normalized = segment.replace(/-/g, '+').replace(/_/g, '/')
  const padded = normalized.padEnd(
    normalized.length + ((4 - (normalized.length % 4)) % 4),
    '=',
  )
  return atob(padded)
}

export function parseJwtPayload(token: string): JwtPayload | null {
  try {
    const parts = token.split('.')
    if (parts.length < 2) return null
    const json = decodeBase64Url(parts[1])
    return JSON.parse(json) as JwtPayload
  } catch {
    return null
  }
}

export function isTokenExpired(token: string): boolean {
  const payload = parseJwtPayload(token)
  if (!payload) return true
  if (typeof payload.exp !== 'number') return false
  return payload.exp * 1000 <= Date.now()
}

export function decodeJwtUser(token: string): AuthUser | null {
  const payload = parseJwtPayload(token)
  if (!payload) return null

  return {
    id: payload.sub !== undefined ? String(payload.sub) : '',
    email: payload.email ?? '',
    name: payload.name ?? payload.email ?? 'User',
    role: payload.role,
  }
}

export function getStoredToken(): string | null {
  try {
    const token = localStorage.getItem(TOKEN_STORAGE_KEY)
    if (!token) return null
    if (isTokenExpired(token)) {
      localStorage.removeItem(TOKEN_STORAGE_KEY)
      return null
    }
    return token
  } catch {
    return null
  }
}

export function setStoredToken(token: string): void {
  try {
    localStorage.setItem(TOKEN_STORAGE_KEY, token)
  } catch {
    // Storage may be unavailable in restricted contexts
  }
}

export function clearStoredToken(): void {
  try {
    localStorage.removeItem(TOKEN_STORAGE_KEY)
  } catch {
    // Storage may be unavailable in restricted contexts
  }
}
