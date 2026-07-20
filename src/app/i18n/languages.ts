export const languageOptions = [
  { code: 'es', shortLabel: 'ES', labelKey: 'common.spanish' },
  { code: 'en', shortLabel: 'EN', labelKey: 'common.english' },
] as const

export type SupportedLanguage = (typeof languageOptions)[number]['code']

export const defaultLanguage: SupportedLanguage = 'es'
export const supportedLanguages = languageOptions.map(({ code }) => code)

export function isSupportedLanguage(
  value: string | null | undefined,
): value is SupportedLanguage {
  return languageOptions.some(({ code }) => code === value)
}
