import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { i18n } from '@/app/i18n/i18n'
import { SessionUnavailable } from './SessionUnavailable'

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

describe('SessionUnavailable', () => {
  it('retries the current session without signing out', async () => {
    await i18n.changeLanguage('es')
    const onRetry = vi.fn().mockResolvedValue(undefined)
    const onSignOut = vi.fn()
    const user = userEvent.setup()

    render(
      <SessionUnavailable onRetry={onRetry} onSignOut={onSignOut} />,
    )
    await user.click(
      screen.getByRole('button', { name: 'Volver a intentar' }),
    )

    expect(onRetry).toHaveBeenCalledOnce()
    expect(onSignOut).not.toHaveBeenCalled()
  })

  it('lets the user discard the local session', async () => {
    await i18n.changeLanguage('en')
    const onSignOut = vi.fn()
    const user = userEvent.setup()

    render(
      <SessionUnavailable
        onRetry={vi.fn().mockResolvedValue(undefined)}
        onSignOut={onSignOut}
      />,
    )
    await user.click(
      screen.getByRole('button', { name: 'Use another account' }),
    )

    expect(onSignOut).toHaveBeenCalledOnce()
  })
})
