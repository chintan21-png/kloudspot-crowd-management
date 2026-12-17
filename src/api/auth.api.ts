import type {
  CreateUserRequest,
  CreateUserResponse,
  LoginRequest,
  LoginResponse,
} from '../types/auth'
import { apiClient } from './client'

export async function loginUser(payload: LoginRequest): Promise<LoginResponse> {
  const { data } = await apiClient.post<LoginResponse>(
    '/api/auth/login',
    payload,
  )
  return data
}

export async function createUser(
  payload: CreateUserRequest,
): Promise<CreateUserResponse> {
  const { data } = await apiClient.post<CreateUserResponse>(
    '/api/user/create',
    payload,
  )
  return data
}
