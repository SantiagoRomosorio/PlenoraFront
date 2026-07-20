import { afterEach, describe, expect, it, vi } from 'vitest'
import { listProducts } from './catalog-api'

const product = {
  id: '5a196ec5-55e0-40e5-8b45-d0a65f694f75',
  sku: 'PLENORA-BAG-01',
  name: 'Urban backpack',
  description: 'Lightweight everyday backpack',
  price: 120_000,
  currency: 'COP',
  categoryId: '6776302f-602d-4306-906b-4ec1784166aa',
  categoryName: 'Accessories',
  brandId: '2791313c-d091-4872-8d8a-8ea3c878b633',
  brandName: 'Plenora Basics',
  stockQuantity: 8,
  active: true,
  createdAt: '2026-07-20T12:00:00Z',
  updatedAt: '2026-07-20T12:00:00Z',
}

function successResponse(data: unknown) {
  return new Response(
    JSON.stringify({
      timestamp: '2026-07-20T12:00:00Z',
      method: 'GET',
      status: 200,
      result: 'OK',
      developerMessage: null,
      message: 'Products returned successfully',
      path: '/api/products',
      data,
    }),
    { status: 200, headers: { 'Content-Type': 'application/json' } },
  )
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('catalog API contract', () => {
  it('accepts a complete product list', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(successResponse([product])),
    )

    await expect(
      listProducts({ accessToken: 'signed-token' }),
    ).resolves.toEqual([product])
  })

  it('rejects malformed product data', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(successResponse([{ ...product, price: null }])),
    )

    await expect(
      listProducts({ accessToken: 'signed-token' }),
    ).rejects.toMatchObject({
      status: 502,
      developerMessage: 'InvalidApiResponse',
    })
  })

  it('rejects an invalid currency code before rendering', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(successResponse([{ ...product, currency: '123' }])),
    )

    await expect(
      listProducts({ accessToken: 'signed-token' }),
    ).rejects.toMatchObject({
      status: 502,
      developerMessage: 'InvalidApiResponse',
    })
  })

  it('rejects prices that cannot preserve cents safely', async () => {
    vi.stubGlobal(
      'fetch',
      vi
        .fn()
        .mockResolvedValue(
          successResponse([{ ...product, price: Number.MAX_SAFE_INTEGER }]),
        ),
    )

    await expect(
      listProducts({ accessToken: 'signed-token' }),
    ).rejects.toMatchObject({
      status: 502,
      developerMessage: 'InvalidApiResponse',
    })
  })
})
