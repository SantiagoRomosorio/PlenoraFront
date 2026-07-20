export interface ApiResponse<T> {
  timestamp: string
  method: string
  status: number
  result: string
  developerMessage: string | null
  message: string
  path: string
  data: T | null
}

export function isApiResponse(value: unknown): value is ApiResponse<unknown> {
  if (!value || typeof value !== 'object') {
    return false
  }

  const candidate = value as Record<string, unknown>

  return (
    typeof candidate.status === 'number' &&
    typeof candidate.message === 'string' &&
    typeof candidate.path === 'string' &&
    'data' in candidate
  )
}
