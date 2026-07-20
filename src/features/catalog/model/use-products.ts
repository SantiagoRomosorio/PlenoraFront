import { useQuery } from '@tanstack/react-query'
import { listProducts } from '@/features/catalog/api/catalog-api'
import { useAuth } from '@/features/auth/model/use-auth'
import { ApiError } from '@/shared/api/api-error'

export const productsQueryKey = ['catalog', 'products'] as const

function shouldRetry(failureCount: number, error: Error) {
  return (
    failureCount < 2 &&
    error instanceof ApiError &&
    (error.status === 0 || error.status >= 500)
  )
}

export function useProducts() {
  const { accessToken, signOut } = useAuth()

  return useQuery({
    queryKey: productsQueryKey,
    queryFn: async ({ signal }) => {
      if (!accessToken) {
        throw new Error('An access token is required to load the catalog')
      }

      try {
        return await listProducts({ accessToken, signal })
      } catch (error) {
        if (error instanceof ApiError && error.status === 401) {
          signOut()
        }

        throw error
      }
    },
    enabled: accessToken !== null,
    retry: shouldRetry,
    retryDelay: (attempt) => Math.min(500 * 2 ** attempt, 2_000),
    staleTime: 60_000,
  })
}
