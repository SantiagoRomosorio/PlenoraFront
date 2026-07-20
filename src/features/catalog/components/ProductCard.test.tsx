import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { i18n } from '@/app/i18n/i18n'
import type { Product } from '@/features/catalog/model/catalog-types'
import { ProductCard } from './ProductCard'

const product: Product = {
  id: '5a196ec5-55e0-40e5-8b45-d0a65f694f75',
  sku: 'PLENORA-BAG-NOMADA-01',
  name: 'Mochila urbana Nómada',
  description: 'A lightweight urban backpack',
  price: 1_250.5,
  currency: 'USD',
  categoryId: 'category-id',
  categoryName: 'Photography',
  brandId: 'brand-id',
  brandName: 'Plenora Optics',
  stockQuantity: 3,
  active: true,
  createdAt: '2026-07-20T12:00:00Z',
  updatedAt: '2026-07-20T12:00:00Z',
}

beforeEach(async () => {
  await i18n.changeLanguage('en')
})

afterEach(() => {
  cleanup()
})

describe('ProductCard', () => {
  it('formats the price and reports available stock', () => {
    render(<ProductCard product={product} />)

    expect(screen.getByText('$1,250.50')).toBeInTheDocument()
    expect(screen.getByText('3 available')).toBeInTheDocument()
  })

  it('reports a product with no inventory as out of stock', () => {
    render(<ProductCard product={{ ...product, stockQuantity: 0 }} />)

    expect(screen.getByText('Out of stock')).toBeInTheDocument()
  })

  it('loads optimized artwork for a demo product', () => {
    const { container } = render(<ProductCard product={product} />)
    const image = container.querySelector('img')

    expect(image).toHaveAttribute('src', expect.stringContaining('backpack-nomada'))
    expect(image).toHaveAttribute('width', '900')
    expect(image).toHaveAttribute('height', '900')
    expect(image).toHaveAttribute('loading', 'lazy')
    expect(image).toHaveAttribute('decoding', 'async')
    expect(image).toHaveAttribute('alt', '')
  })

  it('uses the package fallback when artwork is unavailable', () => {
    const { container } = render(
      <ProductCard product={{ ...product, sku: 'EXTERNAL-PRODUCT' }} />,
    )

    expect(container.querySelector('img')).not.toBeInTheDocument()
    expect(container.querySelector('svg')).toBeInTheDocument()
  })

  it('restores the package fallback when artwork fails to load', () => {
    const { container } = render(<ProductCard product={product} />)

    fireEvent.error(container.querySelector('img') as HTMLImageElement)

    expect(container.querySelector('img')).not.toBeInTheDocument()
    expect(container.querySelector('svg')).toBeInTheDocument()
  })
})
