import { cartSchema } from '@/features/cart/model/cart-schema'
import type { CartItemInput } from '@/features/cart/model/cart-types'
import { apiRequest } from '@/shared/api/http-client'
import { parseApiData } from '@/shared/api/parse-api-data'

interface AuthenticatedCartOptions {
  accessToken: string
  signal?: AbortSignal
}

interface CartMutationOptions extends CartItemInput {
  accessToken: string
}

function parseCart(data: unknown) {
  return parseApiData(
    cartSchema,
    data,
    'The server returned invalid cart data',
  )
}

export async function getCart({
  accessToken,
  signal,
}: AuthenticatedCartOptions) {
  const data = await apiRequest<unknown>('/cart', {
    method: 'GET',
    accessToken,
    ...(signal ? { signal } : {}),
  })

  return parseCart(data)
}

export async function addCartItem({
  accessToken,
  productId,
  quantity,
}: CartMutationOptions) {
  const data = await apiRequest<unknown>('/cart/items', {
    method: 'POST',
    accessToken,
    body: { productId, quantity },
  })

  return parseCart(data)
}

export async function updateCartItemQuantity({
  accessToken,
  productId,
  quantity,
}: CartMutationOptions) {
  const data = await apiRequest<unknown>(`/cart/items/${productId}`, {
    method: 'PATCH',
    accessToken,
    body: { quantity },
  })

  return parseCart(data)
}

export async function removeCartItem(
  accessToken: string,
  productId: string,
) {
  const data = await apiRequest<unknown>(`/cart/items/${productId}`, {
    method: 'DELETE',
    accessToken,
  })

  return parseCart(data)
}
