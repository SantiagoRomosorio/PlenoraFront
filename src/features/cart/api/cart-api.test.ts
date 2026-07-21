import { afterEach, describe, expect, it, vi } from 'vitest'
import type { Cart } from '@/features/cart/model/cart-types'
import {
  addCartItem,
  getCart,
  removeCartItem,
  updateCartItemQuantity,
} from './cart-api'

const cart: Cart = {
  id: '9a588037-1737-4470-98e5-e601ba033421',
  userId: '1de8e74f-aec6-4b64-b06f-76041ea571bd',
  items: [
    {
      id: '47f47521-3a20-4530-aefd-9c0598233362',
      productId: '5a196ec5-55e0-40e5-8b45-d0a65f694f75',
      sku: 'PLENORA-BAG-01',
      productName: 'Urban backpack',
      unitPrice: 120_000,
      currency: 'COP',
      quantity: 2,
      lineTotal: 240_000,
    },
  ],
  total: 240_000,
}

function successResponse(data: unknown, status = 200) {
  return new Response(
    JSON.stringify({
      timestamp: '2026-07-20T12:00:00Z',
      method: 'GET',
      status,
      result: status === 201 ? 'CREATED' : 'OK',
      developerMessage: null,
      message: 'Cart request completed',
      path: '/api/cart',
      data,
    }),
    { status, headers: { 'Content-Type': 'application/json' } },
  )
}

function requestHeaders(fetchMock: ReturnType<typeof vi.fn>) {
  const request = fetchMock.mock.calls[0]?.[1] as RequestInit
  return new Headers(request.headers)
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('cart API contract', () => {
  it('accepts a complete cart response', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(successResponse(cart)))

    await expect(getCart({ accessToken: 'signed-token' })).resolves.toEqual(cart)
  })

  it('rejects malformed cart money data', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(successResponse({ ...cart, total: null })),
    )

    await expect(
      getCart({ accessToken: 'signed-token' }),
    ).rejects.toMatchObject({
      status: 502,
      developerMessage: 'InvalidApiResponse',
    })
  })

  it('adds a product with an authenticated POST request', async () => {
    const fetchMock = vi.fn().mockResolvedValue(successResponse(cart, 201))
    vi.stubGlobal('fetch', fetchMock)

    await addCartItem({
      accessToken: 'signed-token',
      productId: cart.items[0]!.productId,
      quantity: 1,
    })

    expect(fetchMock).toHaveBeenCalledWith(
      '/api/cart/items',
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify({
          productId: cart.items[0]!.productId,
          quantity: 1,
        }),
      }),
    )
    expect(requestHeaders(fetchMock).get('Authorization')).toBe(
      'Bearer signed-token',
    )
  })

  it('updates a product quantity with PATCH', async () => {
    const fetchMock = vi.fn().mockResolvedValue(successResponse(cart))
    vi.stubGlobal('fetch', fetchMock)

    await updateCartItemQuantity({
      accessToken: 'signed-token',
      productId: cart.items[0]!.productId,
      quantity: 3,
    })

    expect(fetchMock).toHaveBeenCalledWith(
      `/api/cart/items/${cart.items[0]!.productId}`,
      expect.objectContaining({
        method: 'PATCH',
        body: JSON.stringify({ quantity: 3 }),
      }),
    )
  })

  it('removes a product with DELETE', async () => {
    const fetchMock = vi.fn().mockResolvedValue(successResponse(cart))
    vi.stubGlobal('fetch', fetchMock)

    await removeCartItem('signed-token', cart.items[0]!.productId)

    expect(fetchMock).toHaveBeenCalledWith(
      `/api/cart/items/${cart.items[0]!.productId}`,
      expect.objectContaining({ method: 'DELETE' }),
    )
  })
})
