import { ApiError } from './api-error'
import { isApiResponse } from './api-response'
import type { ApiResponse } from './api-response'
import { createRequestSignal } from './request-signal'
import { env } from '@/shared/config/env'

interface ApiRequestOptions extends Omit<RequestInit, 'body'> {
  accessToken?: string
  body?: unknown
}

async function parseResponse(response: Response): Promise<unknown> {
  const contentType = response.headers.get('content-type')

  if (!contentType?.includes('application/json')) {
    return null
  }

  try {
    return await response.json()
  } catch (cause) {
    throw new ApiError('The server returned invalid JSON', {
      status: response.status,
      developerMessage: null,
      data: null,
      cause,
    })
  }
}

export async function apiRequest<T>(
  path: string,
  options: ApiRequestOptions = {},
): Promise<T> {
  const { accessToken, body, ...requestOptions } = options
  const headers = new Headers(requestOptions.headers)
  const requestSignal = createRequestSignal(requestOptions.signal)

  headers.set('Accept', 'application/json')

  if (body !== undefined) {
    headers.set('Content-Type', 'application/json')
  }

  if (accessToken) {
    headers.set('Authorization', `Bearer ${accessToken}`)
  }

  let response: Response
  const requestInit: RequestInit = {
    ...requestOptions,
    headers,
    signal: requestSignal.signal,
  }

  if (body !== undefined) {
    requestInit.body = JSON.stringify(body)
  }

  try {
    response = await fetch(`${env.apiBaseUrl}${path}`, requestInit)
    const payload = await parseResponse(response)

    if (!isApiResponse(payload)) {
      throw new ApiError('The server returned an unexpected response', {
        status: response.status,
        developerMessage: null,
        data: payload,
      })
    }

    const typedPayload = payload as ApiResponse<T>

    if (!response.ok) {
      throw new ApiError(typedPayload.message, {
        status: response.status,
        developerMessage: typedPayload.developerMessage,
        data: typedPayload.data,
      })
    }

    if (typedPayload.data === null) {
      throw new ApiError('The server response did not include data', {
        status: response.status,
        developerMessage: typedPayload.developerMessage,
        data: null,
      })
    }

    return typedPayload.data
  } catch (error) {
    if (error instanceof ApiError) {
      throw error
    }

    throw ApiError.network(error)
  } finally {
    requestSignal.dispose()
  }
}
