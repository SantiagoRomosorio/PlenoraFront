import { useTranslation } from 'react-i18next'
import { BrandMarkIcon } from '@/shared/ui/icons'
import styles from './SessionLoader.module.css'

export function SessionLoader() {
  const { t } = useTranslation()

  return (
    <main className={styles.page} aria-live="polite" aria-busy="true">
      <BrandMarkIcon className={styles.logo} />
      <span className={styles.pulse} aria-hidden="true" />
      <p>{t('session.loading')}</p>
    </main>
  )
}
