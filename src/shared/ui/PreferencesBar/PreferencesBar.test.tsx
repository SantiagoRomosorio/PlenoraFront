import { cleanup, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { i18n } from '@/app/i18n/i18n'
import { ThemeProvider } from '@/app/theme/ThemeProvider'
import { PreferencesBar } from './PreferencesBar'

const LANGUAGE_STORAGE_KEY = 'plenora.preferences.language'
const THEME_STORAGE_KEY = 'plenora.preferences.theme'

beforeEach(async () => {
  localStorage.clear()
  localStorage.setItem(THEME_STORAGE_KEY, 'light')
  await i18n.changeLanguage('en')
})

afterEach(() => {
  cleanup()
  document.documentElement.removeAttribute('data-theme')
  document.documentElement.style.removeProperty('color-scheme')
})

function renderPreferences() {
  return render(
    <ThemeProvider>
      <PreferencesBar />
    </ThemeProvider>,
  )
}

describe('PreferencesBar', () => {
  it('changes and persists the selected language', async () => {
    const user = userEvent.setup()
    renderPreferences()

    await user.click(
      screen.getByRole('button', { name: 'Language: English' }),
    )
    await user.click(screen.getByRole('radio', { name: 'Spanish' }))

    await waitFor(() => {
      expect(
        screen.getByRole('button', { name: 'Idioma: Español' }),
      ).toBeInTheDocument()
    })
    expect(localStorage.getItem(LANGUAGE_STORAGE_KEY)).toBe('es')
    expect(document.documentElement).toHaveAttribute('lang', 'es')
  })

  it('closes with Escape and restores focus to the trigger', async () => {
    const user = userEvent.setup()
    renderPreferences()
    const trigger = screen.getByRole('button', {
      name: 'Language: English',
    })

    await user.click(trigger)
    await waitFor(() => {
      expect(screen.getByRole('radio', { name: 'English' })).toHaveFocus()
    })

    await user.keyboard('{Escape}')

    expect(screen.queryByRole('group', { name: 'Language' })).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
  })

  it('toggles and persists the theme', async () => {
    const user = userEvent.setup()
    renderPreferences()

    await user.click(
      screen.getByRole('button', { name: 'Switch to dark theme' }),
    )

    await waitFor(() => {
      expect(document.documentElement).toHaveAttribute('data-theme', 'dark')
    })
    expect(document.documentElement).toHaveStyle({ colorScheme: 'dark' })
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark')
    expect(
      screen.getByRole('button', { name: 'Switch to light theme' }),
    ).toBeInTheDocument()
  })
})
