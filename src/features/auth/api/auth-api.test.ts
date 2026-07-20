import { afterEach, describe, expect, it, vi } from 'vitest'
import { ApiError } from '@/shared/api/api-error'
import { getCurrentUser, login } from './auth-api'

function successResponse(data: unknown) {
  return new Response(
    JSON.stringify({
      timestamp: '2026-07-20T12:00:00Z',
      method: 'GET',
      status: 200,
      result: 'OK',
      developerMessage: null,
      message: 'Success',
      path: '/api/test',
      data,
    }),
    { status: 200, headers: { 'Content-Type': 'application/json' } },
  )
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('authentication API contract', () => {
  it('accepts a complete login response', async () => {
    const token = {
      accessToken: 'signed-token',
      tokenType: 'Bearer',
      expiresInMinutes: 60,
    }
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(successResponse(token)))

    await expect(
      login({ email: 'buyer@example.com', password: 'secret-password' }),
    ).resolves.toEqual(token)
  })

  it('rejects an incomplete current-user response', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(
        successResponse({
          id: '6fda13ae-b5d6-437f-89c8-e02bc0f901af',
          email: 'buyer@example.com',
          fullName: 'Buyer',
          active: true,
          createdAt: '2026-07-20T12:00:00Z',
        }),
      ),
    )

    const request = getCurrentUser('signed-token')

    await expect(request).rejects.toBeInstanceOf(ApiError)
    await expect(request).rejects.toMatchObject({
      status: 502,
      developerMessage: 'InvalidApiResponse',
    })
  })
})
