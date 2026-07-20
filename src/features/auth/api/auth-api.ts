import { z } from 'zod'
import type {
  AuthenticatedUser,
  AuthTokenResponse,
  LoginInput,
} from '@/features/auth/model/auth-types'
import { apiRequest } from '@/shared/api/http-client'
import { parseApiData } from '@/shared/api/parse-api-data'

const authTokenSchema: z.ZodType<AuthTokenResponse> = z.object({
  accessToken: z.string().min(1),
  tokenType: z.literal('Bearer'),
  expiresInMinutes: z.number().positive(),
})

const authenticatedUserSchema: z.ZodType<AuthenticatedUser> = z.object({
  id: z.uuid(),
  email: z.email(),
  fullName: z.string().min(1),
  roles: z.array(z.enum(['CUSTOMER', 'ADMIN'])).min(1),
  active: z.boolean(),
  createdAt: z.string().min(1),
})

export async function login(input: LoginInput) {
  const data = await apiRequest<unknown>('/auth/login', {
    method: 'POST',
    body: input,
  })

  return parseApiData(
    authTokenSchema,
    data,
    'The server returned invalid authentication data',
  )
}

export async function getCurrentUser(accessToken: string) {
  const data = await apiRequest<unknown>('/users/me', {
    method: 'GET',
    accessToken,
  })

  return parseApiData(
    authenticatedUserSchema,
    data,
    'The server returned invalid authentication data',
  )
}
