import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { AUTH_UNAUTHORIZED_EVENT } from '../api/client'
import type { AuthUser } from '../types/auth'
import {
  clearStoredToken,
  decodeJwtUser,
  getStoredToken,
  setStoredToken,
} from '../utils/jwt'
import { AuthContext } from './authContextValue'

interface AuthProviderProps {
  children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [token, setToken] = useState<string | null>(() => getStoredToken())

  const user = useMemo<AuthUser | null>(() => {
    if (!token) return null
    return decodeJwtUser(token)
  }, [token])

  const login = useCallback((nextToken: string) => {
    setStoredToken(nextToken)
    setToken(nextToken)
  }, [])

  const logout = useCallback(() => {
    clearStoredToken()
    setToken(null)
  }, [])

  useEffect(() => {
    const handleUnauthorized = () => {
      setToken(null)
    }

    window.addEventListener(AUTH_UNAUTHORIZED_EVENT, handleUnauthorized)
    return () => {
      window.removeEventListener(AUTH_UNAUTHORIZED_EVENT, handleUnauthorized)
    }
  }, [])

  const value = useMemo(
    () => ({
      token,
      user,
      isAuthenticated: Boolean(token && user),
      login,
      logout,
    }),
    [token, user, login, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
