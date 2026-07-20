import { z } from 'zod'
import type { Product } from './catalog-types'

const maxSafeMoneyValue = Number.MAX_SAFE_INTEGER / 100

export const productSchema: z.ZodType<Product> = z.object({
  id: z.uuid(),
  sku: z.string().min(1),
  name: z.string().min(1),
  description: z.string().nullable(),
  price: z.number().nonnegative().max(maxSafeMoneyValue),
  currency: z.string().regex(/^[A-Z]{3}$/),
  categoryId: z.uuid(),
  categoryName: z.string().min(1),
  brandId: z.uuid(),
  brandName: z.string().min(1),
  stockQuantity: z.number().int().nonnegative(),
  active: z.boolean(),
  createdAt: z.iso.datetime({ offset: true }),
  updatedAt: z.iso.datetime({ offset: true }),
})

export const productListSchema = z.array(productSchema)
