import { useMutation } from '@tanstack/react-query'
import { createUser, loginUser } from '../../../api/auth.api'
import type {
  CreateUserRequest,
  CreateUserResponse,
  LoginRequest,
  LoginResponse,
} from '../../../types/auth'

export function useLoginMutation() {
  return useMutation<LoginResponse, unknown, LoginRequest>({
    mutationFn: loginUser,
  })
}

export function useCreateUserMutation() {
  return useMutation<CreateUserResponse, unknown, CreateUserRequest>({
    mutationFn: createUser,
  })
}
