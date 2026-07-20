import type { ChangeEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { changeLanguage } from '@/app/i18n/i18n'
import type { SupportedLanguage } from '@/app/i18n/resources'
import { useTheme } from '@/app/theme/use-theme'
import { GlobeIcon, MoonIcon, SunIcon } from '@/shared/ui/icons'
import styles from './PreferencesBar.module.css'

function isSupportedLanguage(value: string): value is SupportedLanguage {
  return value === 'es' || value === 'en'
}

export function PreferencesBar() {
  const { i18n, t } = useTranslation()
  const { theme, toggleTheme } = useTheme()
  const language = i18n.resolvedLanguage?.startsWith('en') ? 'en' : 'es'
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
          <option value="es">ES</option>
          <option value="en">EN</option>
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
