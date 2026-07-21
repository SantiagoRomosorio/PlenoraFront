import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { i18n } from '@/app/i18n/i18n'
import { CartTrigger } from './CartTrigger'

beforeEach(async () => {
  await i18n.changeLanguage('en')
})

afterEach(() => {
  cleanup()
})

describe('CartTrigger', () => {
  it('describes and opens an empty cart', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()

    render(
      <CartTrigger
        controls="cart-drawer"
        count={0}
        open={false}
        onClick={onClick}
      />,
    )

    const trigger = screen.getByRole('button', { name: 'Open cart' })
    expect(trigger).toHaveAttribute('aria-controls', 'cart-drawer')
    expect(trigger).toHaveAttribute('aria-expanded', 'false')

    await user.click(trigger)
    expect(onClick).toHaveBeenCalledOnce()
  })

  it('announces the real unit count and caps only the visual badge', () => {
    render(
      <CartTrigger
        controls="cart-drawer"
        count={124}
        open
        onClick={vi.fn()}
      />,
    )

    expect(
      screen.getByRole('button', { name: 'Open cart, 124 units' }),
    ).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText('99+')).toHaveAttribute('aria-hidden', 'true')
  })
})
