import {
  cleanup,
  render,
  screen,
  waitFor,
  within,
} from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { i18n } from '@/app/i18n/i18n'
import { CatalogAccountMenu } from './CatalogAccountMenu'

beforeEach(async () => {
  await i18n.changeLanguage('es')
})

afterEach(() => {
  cleanup()
})

function renderAccountMenu(onSignOut = vi.fn()) {
  render(
    <CatalogAccountMenu userName="Demo User" onSignOut={onSignOut} />,
  )

  return {
    onSignOut,
    trigger: screen.getByRole('button', {
      name: 'Abrir menú de Demo User',
    }),
  }
}

describe('CatalogAccountMenu', () => {
  it('shows account actions in the expected order after a click', async () => {
    const user = userEvent.setup()
    const { trigger } = renderAccountMenu()

    expect(trigger).toHaveAttribute('aria-expanded', 'false')
    expect(
      screen.queryByRole('group', { name: 'Acciones de la cuenta' }),
    ).not.toBeInTheDocument()

    await user.click(trigger)

    const actions = within(
      screen.getByRole('group', { name: 'Acciones de la cuenta' }),
    ).getAllByRole('button')
    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    expect(actions[0]).toHaveTextContent('Configuración')
    expect(actions[0]).toHaveTextContent('Próximamente')
    expect(actions[0]).toBeDisabled()
    expect(actions[1]).toHaveTextContent('Cerrar sesión')
  })

  it('opens on hover and hides after leaving the account area', async () => {
    const user = userEvent.setup()
    const { trigger } = renderAccountMenu()

    await user.hover(trigger)
    expect(
      screen.getByRole('group', { name: 'Acciones de la cuenta' }),
    ).toBeInTheDocument()

    await user.unhover(trigger)

    await waitFor(() => {
      expect(
        screen.queryByRole('group', { name: 'Acciones de la cuenta' }),
      ).not.toBeInTheDocument()
    })
  })

  it('supports keyboard activation and restores focus after Escape', async () => {
    const user = userEvent.setup()
    const { trigger } = renderAccountMenu()

    trigger.focus()
    await user.keyboard('{Enter}')
    expect(trigger).toHaveAttribute('aria-expanded', 'true')

    await user.keyboard('{Escape}')

    await waitFor(() => {
      expect(trigger).toHaveFocus()
    })
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
  })

  it('closes when the user clicks outside', async () => {
    const user = userEvent.setup()
    const { trigger } = renderAccountMenu()

    await user.click(trigger)
    await user.click(document.body)

    expect(trigger).toHaveAttribute('aria-expanded', 'false')
  })

  it('signs out exactly once from the lower action', async () => {
    const user = userEvent.setup()
    const onSignOut = vi.fn()
    const { trigger } = renderAccountMenu(onSignOut)

    await user.click(trigger)
    await user.click(screen.getByRole('button', { name: 'Cerrar sesión' }))

    expect(onSignOut).toHaveBeenCalledOnce()
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
  })
})
