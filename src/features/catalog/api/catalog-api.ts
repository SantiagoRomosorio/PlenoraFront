import { productListSchema } from '@/features/catalog/model/catalog-schema'
import { apiRequest } from '@/shared/api/http-client'
import { parseApiData } from '@/shared/api/parse-api-data'

interface ListProductsOptions {
  accessToken: string
  signal?: AbortSignal
}

export async function listProducts({
  accessToken,
  signal,
}: ListProductsOptions) {
  const data = await apiRequest<unknown>('/products', {
    method: 'GET',
    accessToken,
    ...(signal ? { signal } : {}),
  })

  return parseApiData(
    productListSchema,
    data,
    'The server returned invalid catalog data',
  )
}
