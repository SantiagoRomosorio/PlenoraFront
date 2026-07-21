import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { i18n } from '@/app/i18n/i18n'
import type { Product } from '@/features/catalog/model/catalog-types'
import { ApiError } from '@/shared/api/api-error'
import { CatalogPage } from './CatalogPage'

const { useAuthMock, useCartMock, useProductsMock } = vi.hoisted(() => ({
  useAuthMock: vi.fn(),
  useCartMock: vi.fn(),
  useProductsMock: vi.fn(),
}))

vi.mock('@/features/auth/model/use-auth', () => ({
  useAuth: useAuthMock,
}))

vi.mock('@/features/catalog/model/use-products', () => ({
  useProducts: useProductsMock,
}))

vi.mock('@/features/cart/model/use-cart', () => ({
  useCart: useCartMock,
}))

function createProduct(
  currency: string,
  overrides: Partial<Product> = {},
): Product {
  return {
    id: `5a196ec5-55e0-40e5-8b45-${currency}`,
    sku: `PLENORA-${currency}`,
    name: `${currency} product`,
    description: 'Catalog product',
    price: 100,
    currency,
    categoryId: '6776302f-602d-4306-906b-4ec1784166aa',
    categoryName: 'Home',
    brandId: '2791313c-d091-4872-8d8a-8ea3c878b633',
    brandName: 'Plenora',
    stockQuantity: 3,
    active: true,
    createdAt: '2026-07-20T12:00:00Z',
    updatedAt: '2026-07-20T12:00:00Z',
    ...overrides,
  }
}

function queryState(overrides: Record<string, unknown> = {}) {
  return {
    data: undefined,
    error: null,
    isError: false,
    isFetching: false,
    isPending: false,
    refetch: vi.fn().mockResolvedValue(undefined),
    ...overrides,
  }
}

function cartState(overrides: Record<string, unknown> = {}) {
  return {
    actionError: null,
    addItem: vi.fn().mockResolvedValue(undefined),
    cartQuery: queryState({
      data: {
        id: '9a588037-1737-4470-98e5-e601ba033421',
        userId: '1de8e74f-aec6-4b64-b06f-76041ea571bd',
        items: [],
        total: 0,
      },
    }),
    clearActionError: vi.fn(),
    failedAction: null,
    isMutating: false,
    pendingAction: null,
    removeItem: vi.fn().mockResolvedValue(undefined),
    updateQuantity: vi.fn().mockResolvedValue(undefined),
    ...overrides,
  }
}

beforeEach(async () => {
  await i18n.changeLanguage('en')
  useAuthMock.mockReturnValue({
    signOut: vi.fn(),
    user: { fullName: 'Test Buyer' },
  })
  useCartMock.mockReturnValue(cartState())
})

afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})

describe('CatalogPage', () => {
  it('announces the loading state', () => {
    useProductsMock.mockReturnValue(queryState({ isPending: true }))

    render(<CatalogPage />)

    expect(screen.getByText('Loading catalog…')).toBeInTheDocument()
  })

  it('announces an error and lets the user retry', async () => {
    const refetch = vi.fn().mockResolvedValue(undefined)
    useProductsMock.mockReturnValue(
      queryState({
        error: new ApiError('Server error', {
          status: 500,
          developerMessage: null,
          data: null,
        }),
        isError: true,
        refetch,
      }),
    )

    render(<CatalogPage />)
    const alert = screen.getByRole('alert')

    expect(alert).toHaveTextContent('We could not load the catalog')
    await userEvent.click(within(alert).getByRole('button', { name: 'Try again' }))
    expect(refetch).toHaveBeenCalledOnce()
  })

  it('hides price sorting when active products use different currencies', async () => {
    const user = userEvent.setup()
    useProductsMock.mockReturnValue(
      queryState({ data: [createProduct('COP'), createProduct('USD')] }),
    )

    render(<CatalogPage />)
    await user.click(
      screen.getByRole('button', { name: 'Sort products: Name' }),
    )
    const sort = screen.getByRole('group', { name: 'Sort products' })

    expect(within(sort).getAllByRole('radio')).toHaveLength(1)
    expect(within(sort).getByRole('radio')).toHaveAccessibleName('Name')
  })

  it('reorders product cards when a visible sort option is selected', async () => {
    const user = userEvent.setup()
    useProductsMock.mockReturnValue(
      queryState({
        data: [
          createProduct('COP', {
            id: '10000000-0000-4000-8000-000000000001',
            sku: 'CHEAP',
            name: 'Basic product',
            price: 100,
          }),
          createProduct('COP', {
            id: '10000000-0000-4000-8000-000000000002',
            sku: 'PREMIUM',
            name: 'Premium product',
            price: 300,
          }),
          createProduct('COP', {
            id: '10000000-0000-4000-8000-000000000003',
            sku: 'STANDARD',
            name: 'Standard product',
            price: 200,
          }),
        ],
      }),
    )

    render(<CatalogPage />)
    await user.click(
      screen.getByRole('button', { name: 'Sort products: Name' }),
    )
    await user.click(
      screen.getByText('Price: high to low', { exact: true }),
    )

    expect(
      screen.getByRole('button', {
        name: 'Sort products: Price: high to low',
      }),
    ).toBeInTheDocument()
    expect(
      screen
        .getAllByRole('heading', { level: 2 })
        .map((heading) => heading.textContent),
    ).toEqual(['Premium product', 'Standard product', 'Basic product'])
  })

  it('adds a catalog product through the cart state', async () => {
    const user = userEvent.setup()
    const addItem = vi.fn().mockResolvedValue(undefined)
    const product = createProduct('COP')
    useCartMock.mockReturnValue(cartState({ addItem }))
    useProductsMock.mockReturnValue(queryState({ data: [product] }))

    render(<CatalogPage />)
    await user.click(screen.getByRole('button', { name: 'Add to cart' }))

    expect(addItem).toHaveBeenCalledWith(product.id)
  })

  it('opens the server cart and connects its item actions', async () => {
    const user = userEvent.setup()
    const removeItem = vi.fn().mockResolvedValue(undefined)
    const updateQuantity = vi.fn().mockResolvedValue(undefined)
    useCartMock.mockReturnValue(
      cartState({
        cartQuery: queryState({
          data: {
            id: 'cart-id',
            userId: 'user-id',
            items: [
              {
                id: 'item-id',
                productId: 'product-id',
                sku: 'PLENORA-BAG-01',
                productName: 'Nomad backpack',
                unitPrice: 12.5,
                currency: 'USD',
                quantity: 2,
                lineTotal: 25,
              },
            ],
            total: 25,
          },
        }),
        removeItem,
        updateQuantity,
      }),
    )
    useProductsMock.mockReturnValue(queryState({ data: [] }))

    render(<CatalogPage />)
    await user.click(
      screen.getByRole('button', { name: 'Open cart, 2 units' }),
    )

    expect(screen.getByRole('heading', { name: 'Your cart' })).toBeVisible()
    await user.click(
      screen.getByRole('button', {
        name: 'Increase Nomad backpack quantity',
      }),
    )
    await user.click(screen.getByRole('button', { name: 'Remove' }))

    expect(updateQuantity).toHaveBeenCalledWith('product-id', 3)
    expect(removeItem).toHaveBeenCalledWith('product-id')
  })
})
