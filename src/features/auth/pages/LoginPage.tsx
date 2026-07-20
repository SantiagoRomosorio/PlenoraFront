import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router'
import { BrandPanel } from '@/features/auth/components/BrandPanel'
import { LoginForm } from '@/features/auth/components/LoginForm'
import type { LoginInput } from '@/features/auth/model/auth-types'
import { useAuth } from '@/features/auth/model/use-auth'
import { paths } from '@/shared/routes/paths'
import { PreferencesBar } from '@/shared/ui/PreferencesBar/PreferencesBar'
import { BrandMarkIcon } from '@/shared/ui/icons'
import styles from './LoginPage.module.css'

export function LoginPage() {
  const navigate = useNavigate()
  const { t } = useTranslation()
  const { signIn } = useAuth()

  useEffect(() => {
    document.title = `${t('common.brand')} | ${t('login.submit')}`
  }, [t])

  const handleLogin = async (input: LoginInput) => {
    await signIn(input)
    await navigate(paths.catalog, { replace: true })
  }

  return (
    <main className={styles.page}>
      <BrandPanel />

      <section className={styles.loginPanel}>
        <div className={styles.preferences}>
          <PreferencesBar />
        </div>

        <div className={styles.formContainer}>
          <div className={styles.mobileBrand}>
            <BrandMarkIcon />
            <span>{t('common.brand')}</span>
          </div>
          <LoginForm onSubmit={handleLogin} />
        </div>

        <span className={styles.cornerDetail} aria-hidden="true" />
      </section>
    </main>
  )
}
