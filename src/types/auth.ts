export interface LoginRequest {
  email: string
  password: string
}

export interface LoginResponse {
  token: string
}

export interface CreateUserRequest {
  name: string
  email: string
}

export interface CreateUserResponse {
  message: string
}

export interface ApiErrorResponse {
  error?: string
  errorMessage?: string
  message?: string
}

export interface AuthUser {
  id: string
  email: string
  name: string
  role?: string
}

export interface AuthContextValue {
  token: string | null
  user: AuthUser | null
  isAuthenticated: boolean
  login: (token: string) => void
  logout: () => void
}
