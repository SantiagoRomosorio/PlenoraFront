import type { ChangeEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { changeLanguage } from '@/app/i18n/i18n'
import {
  defaultLanguage,
  isSupportedLanguage,
  languageOptions,
} from '@/app/i18n/languages'
import { useTheme } from '@/app/theme/use-theme'
import { GlobeIcon, MoonIcon, SunIcon } from '@/shared/ui/icons'
import styles from './PreferencesBar.module.css'

export function PreferencesBar() {
  const { i18n, t } = useTranslation()
  const { theme, toggleTheme } = useTheme()
  const resolvedLanguage = i18n.resolvedLanguage?.split('-')[0]
  const language = isSupportedLanguage(resolvedLanguage)
    ? resolvedLanguage
    : defaultLanguage
  const themeLabel =
    theme === 'light'
      ? t('preferences.switchToDark')
      : t('preferences.switchToLight')

  const handleLanguageChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const nextLanguage = event.target.value

    if (isSupportedLanguage(nextLanguage)) {
      void changeLanguage(nextLanguage)
    }
  }

  return (
    <div className={styles.preferences}>
      <label className={styles.languageControl}>
        <span className="sr-only">{t('common.language')}</span>
        <GlobeIcon className={styles.icon} />
        <select
          className={styles.select}
          value={language}
          onChange={handleLanguageChange}
          aria-label={t('common.language')}
        >
          {languageOptions.map((option) => (
            <option key={option.code} value={option.code}>
              {option.shortLabel}
            </option>
          ))}
        </select>
      </label>

      <span className={styles.divider} aria-hidden="true" />

      <button
        className={styles.themeButton}
        type="button"
        onClick={toggleTheme}
        aria-label={themeLabel}
        title={themeLabel}
      >
        {theme === 'light' ? (
          <MoonIcon className={styles.icon} />
        ) : (
          <SunIcon className={styles.icon} />
        )}
      </button>
    </div>
  )
}
