export interface ApiErrorDetails {
  status: number
  developerMessage: string | null
  data: unknown
  cause?: unknown
}

export class ApiError extends Error {
  readonly status: number
  readonly developerMessage: string | null
  readonly data: unknown

  constructor(message: string, details: ApiErrorDetails) {
    super(message, details.cause === undefined ? undefined : { cause: details.cause })
    this.name = 'ApiError'
    this.status = details.status
    this.developerMessage = details.developerMessage
    this.data = details.data
  }

  static network(cause: unknown) {
    return new ApiError('Network request failed', {
      status: 0,
      developerMessage: null,
      data: null,
      cause,
    })
  }
}
