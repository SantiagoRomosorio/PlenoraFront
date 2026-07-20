import type { SupportedLanguage } from './languages'
import { enTranslation } from './locales/en'
import { esTranslation } from './locales/es'
import type { TranslationResource } from './locales/es'

export const resources = {
  es: { translation: esTranslation },
  en: { translation: enTranslation },
} as const satisfies Record<
  SupportedLanguage,
  { translation: TranslationResource }
>
