import { createInstance } from 'i18next'
import { initReactI18next } from 'react-i18next'
import { resources } from './resources'
import type { SupportedLanguage } from './resources'

const LANGUAGE_STORAGE_KEY = 'ecommerce.preferences.language'

function isSupportedLanguage(value: string | null): value is SupportedLanguage {
  return value === 'es' || value === 'en'
}

function resolveInitialLanguage(): SupportedLanguage {
  const storedLanguage = localStorage.getItem(LANGUAGE_STORAGE_KEY)

  if (isSupportedLanguage(storedLanguage)) {
    return storedLanguage
  }

  return navigator.language.toLowerCase().startsWith('en') ? 'en' : 'es'
}

export const i18n = createInstance()

await i18n.use(initReactI18next).init({
  resources,
  lng: resolveInitialLanguage(),
  fallbackLng: 'es',
  supportedLngs: ['es', 'en'],
  interpolation: {
    escapeValue: false,
  },
})

document.documentElement.lang = i18n.resolvedLanguage ?? 'es'

export async function changeLanguage(language: SupportedLanguage) {
  localStorage.setItem(LANGUAGE_STORAGE_KEY, language)
  await i18n.changeLanguage(language)
  document.documentElement.lang = language
}
