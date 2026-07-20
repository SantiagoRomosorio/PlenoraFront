import type { Product } from './catalog-types'

export type CatalogSort = 'name' | 'priceAsc' | 'priceDesc'

function normalize(value: string) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase()
}

export function filterProducts(
  products: Product[],
  search: string,
  sort: CatalogSort,
) {
  const query = normalize(search.trim())
  const visibleProducts = products.filter((product) => {
    if (!product.active) {
      return false
    }

    if (!query) {
      return true
    }

    return normalize(
      [
        product.name,
        product.description ?? '',
        product.brandName,
        product.categoryName,
        product.sku,
      ].join(' '),
    ).includes(query)
  })

  return visibleProducts.toSorted((left, right) => {
    if (sort === 'priceAsc') {
      return left.price - right.price
    }

    if (sort === 'priceDesc') {
      return right.price - left.price
    }

    return left.name.localeCompare(right.name)
  })
}
