import { describe, expect, it } from 'vitest'
import type { Product } from './catalog-types'
import { canSortProductsByPrice, filterProducts } from './filter-products'

function createProduct(overrides: Partial<Product> = {}): Product {
  return {
    id: 'product-id',
    sku: 'PLENORA-001',
    name: 'Default product',
    description: 'Default description',
    price: 100,
    currency: 'USD',
    categoryId: 'category-id',
    categoryName: 'Home',
    brandId: 'brand-id',
    brandName: 'Plenora',
    stockQuantity: 5,
    active: true,
    createdAt: '2026-07-20T12:00:00Z',
    updatedAt: '2026-07-20T12:00:00Z',
    ...overrides,
  }
}

describe('filterProducts', () => {
  it('excludes inactive products even when there is no search query', () => {
    const activeProduct = createProduct({ id: 'active', name: 'Active' })
    const inactiveProduct = createProduct({
      id: 'inactive',
      name: 'Inactive',
      active: false,
    })

    expect(filterProducts([inactiveProduct, activeProduct], '', 'name')).toEqual([
      activeProduct,
    ])
  })

  it('matches searches without accents against accented product data', () => {
    const camera = createProduct({
      id: 'camera',
      name: 'Cámara clásica',
      description: 'Edición fotográfica',
      categoryName: 'Tecnología',
    })
    const headphones = createProduct({
      id: 'headphones',
      name: 'Wireless headphones',
    })

    expect(filterProducts([headphones, camera], '  CAMARA  ', 'name')).toEqual([
      camera,
    ])
  })

  it('sorts active products by name', () => {
    const zulu = createProduct({ id: 'zulu', name: 'Zulu' })
    const alpha = createProduct({ id: 'alpha', name: 'Alpha' })
    const bravo = createProduct({ id: 'bravo', name: 'Bravo' })

    expect(filterProducts([zulu, alpha, bravo], '', 'name')).toEqual([
      alpha,
      bravo,
      zulu,
    ])
  })

  it.each([
    ['priceAsc', ['low', 'medium', 'high']],
    ['priceDesc', ['high', 'medium', 'low']],
  ] as const)('sorts products by %s', (sort, expectedIds) => {
    const products = [
      createProduct({ id: 'high', price: 300 }),
      createProduct({ id: 'low', price: 50 }),
      createProduct({ id: 'medium', price: 125 }),
    ]

    expect(filterProducts(products, '', sort).map(({ id }) => id)).toEqual(
      expectedIds,
    )
  })

  it('only enables price sorting for one active currency', () => {
    const copProduct = createProduct({ id: 'cop', currency: 'COP' })
    const usdProduct = createProduct({ id: 'usd', currency: 'USD' })
    const inactiveUsdProduct = createProduct({
      id: 'inactive-usd',
      currency: 'USD',
      active: false,
    })

    expect(canSortProductsByPrice([copProduct, inactiveUsdProduct])).toBe(true)
    expect(canSortProductsByPrice([copProduct, usdProduct])).toBe(false)
  })
})
