import { z } from 'zod'
import type {
  AuthenticatedUser,
  AuthTokenResponse,
  LoginInput,
} from '@/features/auth/model/auth-types'
import { ApiError } from '@/shared/api/api-error'
import { apiRequest } from '@/shared/api/http-client'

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

function validateData<T>(schema: z.ZodType<T>, data: unknown): T {
  const result = schema.safeParse(data)

  if (!result.success) {
    throw new ApiError('The server returned invalid authentication data', {
      status: 502,
      developerMessage: 'InvalidApiResponse',
      data: result.error.issues,
    })
  }

  return result.data
}

export async function login(input: LoginInput) {
  const data = await apiRequest<unknown>('/auth/login', {
    method: 'POST',
    body: input,
  })

  return validateData(authTokenSchema, data)
}

export async function getCurrentUser(accessToken: string) {
  const data = await apiRequest<unknown>('/users/me', {
    method: 'GET',
    accessToken,
  })

  return validateData(authenticatedUserSchema, data)
}
