import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { i18n } from '@/app/i18n/i18n'
import type { Cart } from '@/features/cart/model/cart-types'
import { CartDrawer } from './CartDrawer'

const cart: Cart = {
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
}

function renderDrawer(overrides: Partial<Parameters<typeof CartDrawer>[0]> = {}) {
  const props: Parameters<typeof CartDrawer>[0] = {
    actionError: null,
    cart,
    failedAction: null,
    id: 'cart-drawer',
    isError: false,
    isFetching: false,
    isLoading: false,
    isMutating: false,
    onClose: vi.fn(),
    onRemove: vi.fn().mockResolvedValue(undefined),
    onRetry: vi.fn().mockResolvedValue(undefined),
    onUpdate: vi.fn().mockResolvedValue(undefined),
    open: true,
    pendingAction: null,
    ...overrides,
  }

  return { ...render(<CartDrawer {...props} />), props }
}

beforeEach(async () => {
  await i18n.changeLanguage('en')
})

afterEach(() => {
  cleanup()
})

describe('CartDrawer', () => {
  it('renders server cart data and updates quantities', async () => {
    const user = userEvent.setup()
    const { props } = renderDrawer()

    expect(screen.getByRole('heading', { name: 'Your cart' })).toBeVisible()
    expect(screen.getByText('Nomad backpack')).toBeVisible()
    expect(screen.getByText('$12.50 each')).toBeVisible()
    expect(screen.getAllByText('$25.00')).toHaveLength(2)

    await user.click(
      screen.getByRole('button', {
        name: 'Decrease Nomad backpack quantity',
      }),
    )
    await user.click(
      screen.getByRole('button', {
        name: 'Increase Nomad backpack quantity',
      }),
    )
    await user.click(screen.getByRole('button', { name: 'Remove' }))

    expect(props.onUpdate).toHaveBeenNthCalledWith(1, 'product-id', 1)
    expect(props.onUpdate).toHaveBeenNthCalledWith(2, 'product-id', 3)
    expect(props.onRemove).toHaveBeenCalledWith('product-id')
  })

  it('renders the empty state from an empty server cart', () => {
    renderDrawer({ cart: { ...cart, items: [], total: 0 } })

    expect(screen.getByText('Your cart is empty')).toBeVisible()
    expect(screen.queryByText('Subtotal')).not.toBeInTheDocument()
  })

  it('does not present an invalid subtotal for mixed currencies', () => {
    renderDrawer({
      cart: {
        ...cart,
        items: [
          ...cart.items,
          {
            ...cart.items[0]!,
            id: 'second-item-id',
            productId: 'second-product-id',
            currency: 'COP',
          },
        ],
      },
    })

    expect(screen.queryByText('Subtotal')).not.toBeInTheDocument()
    expect(screen.getByText(/multiple currencies/)).toBeVisible()
  })

  it('closes from its accessible close control', async () => {
    const user = userEvent.setup()
    const { props } = renderDrawer()

    await user.click(screen.getByRole('button', { name: 'Close cart' }))

    expect(props.onClose).toHaveBeenCalledOnce()
  })
})
