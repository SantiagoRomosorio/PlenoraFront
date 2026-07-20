import { ApiError } from './api-error'
import { isApiResponse } from './api-response'
import type { ApiResponse } from './api-response'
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

  return response.json()
}

export async function apiRequest<T>(
  path: string,
  options: ApiRequestOptions = {},
): Promise<T> {
  const { accessToken, body, ...requestOptions } = options
  const headers = new Headers(requestOptions.headers)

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
  }

  if (body !== undefined) {
    requestInit.body = JSON.stringify(body)
  }

  try {
    response = await fetch(`${env.apiBaseUrl}${path}`, requestInit)
  } catch (error) {
    throw ApiError.network(error)
  }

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
}
