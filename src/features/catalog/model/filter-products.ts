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
  locale?: string,
) {
  const collator = new Intl.Collator(locale, {
    numeric: true,
    sensitivity: 'base',
  })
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
    const currencyOrder = collator.compare(left.currency, right.currency)

    if (sort === 'priceAsc') {
      return currencyOrder || left.price - right.price
    }

    if (sort === 'priceDesc') {
      return currencyOrder || right.price - left.price
    }

    return collator.compare(left.name, right.name)
  })
}

export function canSortProductsByPrice(products: Product[]) {
  const currencies = new Set(
    products.filter((product) => product.active).map((product) => product.currency),
  )

  return currencies.size <= 1
}
