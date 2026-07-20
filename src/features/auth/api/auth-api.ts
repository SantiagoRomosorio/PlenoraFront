import type {
  AuthenticatedUser,
  AuthTokenResponse,
  LoginInput,
} from '@/features/auth/model/auth-types'
import { apiRequest } from '@/shared/api/http-client'

export function login(input: LoginInput) {
  return apiRequest<AuthTokenResponse>('/auth/login', {
    method: 'POST',
    body: input,
  })
}

export function getCurrentUser(accessToken: string) {
  return apiRequest<AuthenticatedUser>('/users/me', {
    method: 'GET',
    accessToken,
  })
}
