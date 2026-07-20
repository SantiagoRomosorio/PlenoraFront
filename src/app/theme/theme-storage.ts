import type { Theme } from './theme-context'

const THEME_STORAGE_KEY = 'ecommerce.preferences.theme'

function isTheme(value: string | null): value is Theme {
  return value === 'light' || value === 'dark'
}

export function readTheme(): Theme {
  const storedTheme = localStorage.getItem(THEME_STORAGE_KEY)

  if (isTheme(storedTheme)) {
    return storedTheme
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
}

export function writeTheme(theme: Theme) {
  localStorage.setItem(THEME_STORAGE_KEY, theme)
}
