import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Navigate } from 'react-router'
import { useAuth } from '@/features/auth/model/use-auth'
import { paths } from '@/shared/routes/paths'
import { Button } from '@/shared/ui/Button/Button'
import { BrandMarkIcon, ShieldCheckIcon } from '@/shared/ui/icons'
import styles from './SessionPage.module.css'

export function SessionPage() {
  const { t } = useTranslation()
  const { signOut, user } = useAuth()

  useEffect(() => {
    document.title = `${t('common.brand')} | ${t('session.title')}`
  }, [t])

  if (!user) {
    return <Navigate to={paths.login} replace />
  }

  return (
    <main className={styles.page}>
      <section className={styles.card}>
        <div className={styles.logoRow}>
          <BrandMarkIcon className={styles.logo} />
          <span>{t('common.brand')}</span>
        </div>

        <span className={styles.successIcon}>
          <ShieldCheckIcon />
        </span>
        <p className={styles.eyebrow}>{t('session.title')}</p>
        <h1>{t('session.greeting', { name: user.fullName })}</h1>
        <p className={styles.description}>{t('session.description')}</p>

        <dl className={styles.details}>
          <div>
            <dt>Email</dt>
            <dd>{user.email}</dd>
          </div>
          <div>
            <dt>{t('session.role')}</dt>
            <dd>{user.roles.join(', ')}</dd>
          </div>
        </dl>

        <Button type="button" variant="secondary" onClick={signOut} fullWidth>
          {t('session.signOut')}
        </Button>
      </section>
    </main>
  )
}
