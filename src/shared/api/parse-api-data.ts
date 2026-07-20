import type { ZodType } from 'zod'
import { ApiError } from './api-error'

export function parseApiData<T>(
  schema: ZodType<T>,
  data: unknown,
  errorMessage: string,
): T {
  const result = schema.safeParse(data)

  if (!result.success) {
    throw new ApiError(errorMessage, {
      status: 502,
      developerMessage: 'InvalidApiResponse',
      data: result.error.issues,
    })
  }

  return result.data
}
