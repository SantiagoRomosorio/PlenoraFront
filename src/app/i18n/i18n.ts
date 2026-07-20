import { createInstance } from 'i18next'
import { initReactI18next } from 'react-i18next'
import {
  defaultLanguage,
  isSupportedLanguage,
  supportedLanguages,
} from './languages'
import type { SupportedLanguage } from './languages'
import { resources } from './resources'

const LANGUAGE_STORAGE_KEY = 'ecommerce.preferences.language'

function resolveInitialLanguage(): SupportedLanguage {
  const storedLanguage = localStorage.getItem(LANGUAGE_STORAGE_KEY)

  if (isSupportedLanguage(storedLanguage)) {
    return storedLanguage
  }

  const browserLanguage = navigator.language.toLowerCase().split('-')[0]

  return isSupportedLanguage(browserLanguage)
    ? browserLanguage
    : defaultLanguage
}

export const i18n = createInstance()

await i18n.use(initReactI18next).init({
  resources,
  lng: resolveInitialLanguage(),
  fallbackLng: defaultLanguage,
  supportedLngs: supportedLanguages,
  interpolation: {
    escapeValue: false,
  },
})

document.documentElement.lang = i18n.resolvedLanguage ?? defaultLanguage

export async function changeLanguage(language: SupportedLanguage) {
  localStorage.setItem(LANGUAGE_STORAGE_KEY, language)
  await i18n.changeLanguage(language)
  document.documentElement.lang = language
}
