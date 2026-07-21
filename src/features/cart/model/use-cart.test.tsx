import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { act, renderHook, waitFor } from '@testing-library/react'
import type { PropsWithChildren } from 'react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { Cart } from '@/features/cart/model/cart-types'
import { ApiError } from '@/shared/api/api-error'
import { cartKeys, useCart } from './use-cart'

const {
  addCartItemMock,
  getCartMock,
  removeCartItemMock,
  signOutMock,
  updateCartItemQuantityMock,
  useAuthMock,
} = vi.hoisted(() => ({
  addCartItemMock: vi.fn(),
  getCartMock: vi.fn(),
  removeCartItemMock: vi.fn(),
  signOutMock: vi.fn(),
  updateCartItemQuantityMock: vi.fn(),
  useAuthMock: vi.fn(),
}))

vi.mock('@/features/cart/api/cart-api', () => ({
  addCartItem: addCartItemMock,
  getCart: getCartMock,
  removeCartItem: removeCartItemMock,
  updateCartItemQuantity: updateCartItemQuantityMock,
}))

vi.mock('@/features/auth/model/use-auth', () => ({
  useAuth: useAuthMock,
}))

const userId = '1de8e74f-aec6-4b64-b06f-76041ea571bd'
const productId = '5a196ec5-55e0-40e5-8b45-d0a65f694f75'
const emptyCart: Cart = {
  id: '9a588037-1737-4470-98e5-e601ba033421',
  userId,
  items: [],
  total: 0,
}

function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  })
}

function createWrapper(queryClient: QueryClient) {
  return function Wrapper({ children }: PropsWithChildren) {
    return (
      <QueryClientProvider client={queryClient}>
        {children}
      </QueryClientProvider>
    )
  }
}

beforeEach(() => {
  vi.clearAllMocks()
  useAuthMock.mockReturnValue({
    accessToken: 'signed-token',
    signOut: signOutMock,
    user: { id: userId },
  })
  getCartMock.mockResolvedValue(emptyCart)
})

describe('useCart', () => {
  it('loads the current cart into a cache isolated by user', async () => {
    const queryClient = createQueryClient()
    const { result } = renderHook(() => useCart(), {
      wrapper: createWrapper(queryClient),
    })

    await waitFor(() => expect(result.current.cartQuery.isSuccess).toBe(true))

    expect(getCartMock).toHaveBeenCalledWith(
      expect.objectContaining({ accessToken: 'signed-token' }),
    )
    expect(queryClient.getQueryData(cartKeys.current(userId))).toEqual(emptyCart)
  })

  it('does not request a cart without an authenticated user', () => {
    useAuthMock.mockReturnValue({
      accessToken: null,
      signOut: signOutMock,
      user: null,
    })

    const { result } = renderHook(() => useCart(), {
      wrapper: createWrapper(createQueryClient()),
    })

    expect(result.current.cartQuery.fetchStatus).toBe('idle')
    expect(getCartMock).not.toHaveBeenCalled()
  })

  it('replaces cached state with the authoritative add response', async () => {
    const updatedCart: Cart = {
      ...emptyCart,
      items: [
        {
          id: '47f47521-3a20-4530-aefd-9c0598233362',
          productId,
          sku: 'PLENORA-BAG-01',
          productName: 'Urban backpack',
          unitPrice: 120_000,
          currency: 'COP',
          quantity: 1,
          lineTotal: 120_000,
        },
      ],
      total: 120_000,
    }
    addCartItemMock.mockResolvedValue(updatedCart)
    const queryClient = createQueryClient()
    const { result } = renderHook(() => useCart(), {
      wrapper: createWrapper(queryClient),
    })
    await waitFor(() => expect(result.current.cartQuery.isSuccess).toBe(true))

    await act(() => result.current.addItem(productId))

    expect(addCartItemMock).toHaveBeenCalledWith({
      accessToken: 'signed-token',
      productId,
      quantity: 1,
    })
    expect(queryClient.getQueryData(cartKeys.current(userId))).toEqual(
      updatedCart,
    )
  })

  it('signs out when the cart request is unauthorized', async () => {
    getCartMock.mockRejectedValue(
      new ApiError('Authentication required', {
        status: 401,
        developerMessage: null,
        data: null,
      }),
    )

    const { result } = renderHook(() => useCart(), {
      wrapper: createWrapper(createQueryClient()),
    })

    await waitFor(() => expect(result.current.cartQuery.isError).toBe(true))
    expect(signOutMock).toHaveBeenCalledOnce()
  })
})
