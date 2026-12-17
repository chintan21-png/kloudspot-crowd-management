import axios from 'axios'
import type { ApiErrorResponse } from '../types/auth'

const STATUS_FALLBACKS: Record<number, string> = {
  400: 'Invalid request payload. Please check the entered details.',
  401: 'Invalid email or password. Please try again.',
  403: 'You do not have permission to perform this action.',
  404: 'Requested resource was not found.',
  500: 'An internal server error occurred. Please try again later.',
}

export function getApiErrorMessage(
  error: unknown,
  fallback = 'Something went wrong. Please try again.',
): string {
  if (axios.isAxiosError<ApiErrorResponse>(error)) {
    const serverMessage =
      error.response?.data?.errorMessage ||
      error.response?.data?.message ||
      error.response?.data?.error

    if (typeof serverMessage === 'string' && serverMessage.trim().length > 0) {
      return serverMessage.trim()
    }

    const status = error.response?.status
    if (status && STATUS_FALLBACKS[status]) {
      return STATUS_FALLBACKS[status]
    }

    if (error.code === 'ECONNABORTED') {
      return 'Request timed out. Please try again.'
    }

    if (!error.response) {
      return 'Unable to connect to the server. Please check your internet connection.'
    }
  }

  if (error instanceof Error && error.message.trim().length > 0) {
    return error.message
  }

  return fallback
}
