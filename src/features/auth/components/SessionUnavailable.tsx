import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/shared/ui/Button/Button'
import { BrandMarkIcon } from '@/shared/ui/icons'
import styles from './SessionUnavailable.module.css'

interface SessionUnavailableProps {
  onRetry: () => Promise<void>
  onSignOut: () => void
}

export function SessionUnavailable({
  onRetry,
  onSignOut,
}: SessionUnavailableProps) {
  const { t } = useTranslation()
  const [isRetrying, setIsRetrying] = useState(false)

  const handleRetry = async () => {
    setIsRetrying(true)

    try {
      await onRetry()
    } finally {
      setIsRetrying(false)
    }
  }

  return (
    <main className={styles.page}>
      <section className={styles.card}>
        <BrandMarkIcon className={styles.logo} />
        <h1>{t('session.unavailableTitle')}</h1>
        <p>{t('session.unavailableDescription')}</p>
        <div className={styles.actions}>
          <Button
            type="button"
            onClick={() => void handleRetry()}
            loading={isRetrying}
          >
            {isRetrying ? t('session.retrying') : t('session.retry')}
          </Button>
          <Button type="button" variant="text" onClick={onSignOut}>
            {t('session.signInAgain')}
          </Button>
        </div>
      </section>
    </main>
  )
}
