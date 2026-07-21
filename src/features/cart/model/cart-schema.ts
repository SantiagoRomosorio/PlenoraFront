import { z } from 'zod'
import type { Cart, CartItem } from './cart-types'

const maxSafeMoneyValue = Number.MAX_SAFE_INTEGER / 100

const moneySchema = z.number().nonnegative().max(maxSafeMoneyValue)

export const cartItemSchema: z.ZodType<CartItem> = z.object({
  id: z.uuid(),
  productId: z.uuid(),
  sku: z.string().min(1),
  productName: z.string().min(1),
  unitPrice: moneySchema,
  currency: z.string().regex(/^[A-Z]{3}$/),
  quantity: z.number().int().min(1).max(1_000),
  lineTotal: moneySchema,
})

export const cartSchema: z.ZodType<Cart> = z.object({
  id: z.uuid(),
  userId: z.uuid(),
  items: z.array(cartItemSchema),
  total: moneySchema,
})
