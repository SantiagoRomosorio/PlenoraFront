import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  addCartItem,
  getCart,
  removeCartItem,
  updateCartItemQuantity,
} from '@/features/cart/api/cart-api'
import type { Cart, CartItemInput } from '@/features/cart/model/cart-types'
import { useAuth } from '@/features/auth/model/use-auth'
import { ApiError } from '@/shared/api/api-error'

export const cartKeys = {
  all: ['commerce', 'cart'] as const,
  current: (userId: string) =>
    [...cartKeys.all, 'current', userId] as const,
}

export interface PendingCartAction {
  productId: string
  type: 'add' | 'update' | 'remove'
}

function shouldRetry(failureCount: number, error: Error) {
  return (
    failureCount < 2 &&
    error instanceof ApiError &&
    (error.status === 0 || error.status >= 500)
  )
}

export function useCart() {
  const queryClient = useQueryClient()
  const { accessToken, signOut, user } = useAuth()
  const userId = user?.id ?? null
  const queryKey = cartKeys.current(userId ?? 'anonymous')
  const mutationScope = { id: `cart:${userId ?? 'anonymous'}` }

  const handleUnauthorized = (error: Error) => {
    if (error instanceof ApiError && error.status === 401) {
      signOut()
    }
  }

  const cartQuery = useQuery({
    queryKey,
    queryFn: async ({ signal }) => {
      if (!accessToken) {
        throw new Error('An access token is required to load the cart')
      }

      try {
        return await getCart({ accessToken, signal })
      } catch (error) {
        if (error instanceof Error) {
          handleUnauthorized(error)
        }

        throw error
      }
    },
    enabled: accessToken !== null && userId !== null,
    retry: shouldRetry,
    retryDelay: (attempt) => Math.min(500 * 2 ** attempt, 2_000),
    staleTime: 30_000,
  })

  const replaceCart = (cart: Cart) => {
    queryClient.setQueryData(queryKey, cart)
  }

  const handleMutationError = (error: Error) => {
    handleUnauthorized(error)

    if (error instanceof ApiError && error.status === 404) {
      void queryClient.invalidateQueries({ queryKey })
    }
  }

  const addMutation = useMutation({
    mutationKey: [...cartKeys.all, 'add'],
    scope: mutationScope,
    mutationFn: (input: CartItemInput) => {
      if (!accessToken) {
        throw new Error('An access token is required to add a cart item')
      }

      return addCartItem({ accessToken, ...input })
    },
    onSuccess: replaceCart,
    onError: handleMutationError,
  })

  const updateMutation = useMutation({
    mutationKey: [...cartKeys.all, 'update'],
    scope: mutationScope,
    mutationFn: (input: CartItemInput) => {
      if (!accessToken) {
        throw new Error('An access token is required to update a cart item')
      }

      return updateCartItemQuantity({ accessToken, ...input })
    },
    onSuccess: replaceCart,
    onError: handleMutationError,
  })

  const removeMutation = useMutation({
    mutationKey: [...cartKeys.all, 'remove'],
    scope: mutationScope,
    mutationFn: (productId: string) => {
      if (!accessToken) {
        throw new Error('An access token is required to remove a cart item')
      }

      return removeCartItem(accessToken, productId)
    },
    onSuccess: replaceCart,
    onError: handleMutationError,
  })

  const clearActionError = () => {
    addMutation.reset()
    updateMutation.reset()
    removeMutation.reset()
  }

  const addItem = async (productId: string, quantity = 1) => {
    clearActionError()
    await addMutation.mutateAsync({ productId, quantity })
  }

  const updateQuantity = async (productId: string, quantity: number) => {
    clearActionError()
    await updateMutation.mutateAsync({ productId, quantity })
  }

  const removeItem = async (productId: string) => {
    clearActionError()
    await removeMutation.mutateAsync(productId)
  }

  const pendingAction: PendingCartAction | null = addMutation.isPending
    ? { type: 'add', productId: addMutation.variables.productId }
    : updateMutation.isPending
      ? { type: 'update', productId: updateMutation.variables.productId }
      : removeMutation.isPending
        ? { type: 'remove', productId: removeMutation.variables }
        : null

  const failedAction: PendingCartAction | null = addMutation.isError
    ? { type: 'add', productId: addMutation.variables.productId }
    : updateMutation.isError
      ? { type: 'update', productId: updateMutation.variables.productId }
      : removeMutation.isError
        ? { type: 'remove', productId: removeMutation.variables }
        : null

  return {
    actionError:
      addMutation.error ?? updateMutation.error ?? removeMutation.error,
    addItem,
    cartQuery,
    clearActionError,
    failedAction,
    isMutating: pendingAction !== null,
    pendingAction,
    removeItem,
    updateQuantity,
  }
}
