import { useTranslation } from 'react-i18next'
import {
  defaultLanguage,
  isSupportedLanguage,
} from '@/app/i18n/languages'
import { useTheme } from '@/app/theme/use-theme'
import { MoonIcon, SunIcon } from '@/shared/ui/icons'
import { LanguageMenu } from './LanguageMenu'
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

  return (
    <div className={styles.preferences}>
      <LanguageMenu language={language} />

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
