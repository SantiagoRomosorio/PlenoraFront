import { act, cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { i18n } from '@/app/i18n/i18n'
import { ApiError } from '@/shared/api/api-error'
import { LoginForm } from './LoginForm'

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

async function fillValidCredentials() {
  const user = userEvent.setup()

  await user.type(screen.getByLabelText('Email address'), 'buyer@example.com')
  await user.type(screen.getByLabelText('Password'), 'secret-password')

  return user
}

describe('LoginForm', () => {
  it('shows required validation messages in Spanish', async () => {
    await i18n.changeLanguage('es')
    const onSubmit = vi.fn()
    const user = userEvent.setup()

    render(<LoginForm onSubmit={onSubmit} />)
    await user.click(screen.getByRole('button', { name: 'Iniciar sesión' }))

    expect(
      await screen.findByText('Escribe tu correo electrónico.'),
    ).toBeInTheDocument()
    expect(screen.getByText('Escribe tu contraseña.')).toBeInTheDocument()
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('shows invalid-email validation in English', async () => {
    await i18n.changeLanguage('en')
    const onSubmit = vi.fn()
    const user = userEvent.setup()

    render(<LoginForm onSubmit={onSubmit} />)
    await user.type(screen.getByLabelText('Email address'), 'not-an-email')
    await user.type(screen.getByLabelText('Password'), 'secret-password')
    await user.click(screen.getByRole('button', { name: 'Sign in' }))

    expect(await screen.findByText('Enter a valid email address.')).toBeInTheDocument()
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('translates an existing validation error when language changes', async () => {
    await i18n.changeLanguage('es')
    const user = userEvent.setup()

    render(<LoginForm onSubmit={vi.fn()} />)
    await user.click(screen.getByRole('button', { name: 'Iniciar sesión' }))
    expect(
      await screen.findByText('Escribe tu correo electrónico.'),
    ).toBeInTheDocument()

    await act(async () => {
      await i18n.changeLanguage('en')
    })

    expect(
      await screen.findByText('Enter your email address.'),
    ).toBeInTheDocument()
    expect(
      screen.queryByText('Escribe tu correo electrónico.'),
    ).not.toBeInTheDocument()
  })

  it('toggles the password visibility and accessible action label', async () => {
    await i18n.changeLanguage('en')
    const user = userEvent.setup()

    render(<LoginForm onSubmit={vi.fn()} />)
    const passwordInput = screen.getByLabelText('Password')

    expect(passwordInput).toHaveAttribute('type', 'password')

    await user.click(screen.getByRole('button', { name: 'Show password' }))

    expect(passwordInput).toHaveAttribute('type', 'text')
    expect(
      screen.getByRole('button', { name: 'Hide password' }),
    ).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Hide password' }))

    expect(passwordInput).toHaveAttribute('type', 'password')
  })

  it('shows the pending-registration notice', async () => {
    await i18n.changeLanguage('en')
    const user = userEvent.setup()

    render(<LoginForm onSubmit={vi.fn()} />)
    await user.click(screen.getByRole('button', { name: 'Create account' }))

    expect(screen.getByRole('status')).toHaveTextContent(
      'Registration will be available soon.',
    )
  })

  it('maps an unauthorized API response to invalid credentials', async () => {
    await i18n.changeLanguage('en')
    const onSubmit = vi.fn().mockRejectedValue(
      new ApiError('Unauthorized', {
        status: 401,
        developerMessage: null,
        data: null,
      }),
    )

    render(<LoginForm onSubmit={onSubmit} />)
    const user = await fillValidCredentials()
    await user.click(screen.getByRole('button', { name: 'Sign in' }))

    expect(onSubmit).toHaveBeenCalledWith({
      email: 'buyer@example.com',
      password: 'secret-password',
    })
    expect(await screen.findByRole('alert')).toHaveTextContent(
      'The email or password is incorrect.',
    )
  })

  it('maps a network failure to the connection message', async () => {
    await i18n.changeLanguage('en')
    const onSubmit = vi
      .fn()
      .mockRejectedValue(ApiError.network(new TypeError('Failed to fetch')))

    render(<LoginForm onSubmit={onSubmit} />)
    const user = await fillValidCredentials()
    await user.click(screen.getByRole('button', { name: 'Sign in' }))

    expect(onSubmit).toHaveBeenCalledWith({
      email: 'buyer@example.com',
      password: 'secret-password',
    })
    expect(await screen.findByRole('alert')).toHaveTextContent(
      'We could not reach the server. Make sure the backend is running.',
    )
  })
})
