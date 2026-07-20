import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import type { LoginInput } from '@/features/auth/model/auth-types'
import {
  isLoginValidationKey,
  loginSchema,
} from '@/features/auth/model/login-schema'
import type { LoginFormValues } from '@/features/auth/model/login-schema'
import { ApiError } from '@/shared/api/api-error'
import { Alert } from '@/shared/ui/Alert/Alert'
import { Button } from '@/shared/ui/Button/Button'
import { TextField } from '@/shared/ui/TextField/TextField'
import {
  ArrowRightIcon,
  EyeIcon,
  EyeOffIcon,
  ShieldCheckIcon,
} from '@/shared/ui/icons'
import styles from './LoginForm.module.css'

interface LoginFormProps {
  onSubmit: (input: LoginInput) => Promise<void>
}

type SubmissionErrorKey =
  | 'login.errors.invalidCredentials'
  | 'login.errors.connection'
  | 'login.errors.generic'

export function LoginForm({ onSubmit }: LoginFormProps) {
  const { t } = useTranslation()
  const [showPassword, setShowPassword] = useState(false)
  const [submissionError, setSubmissionError] =
    useState<SubmissionErrorKey | null>(null)
  const [showRegistrationNotice, setShowRegistrationNotice] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
    mode: 'onBlur',
  })

  const handleValidSubmit = async (values: LoginFormValues) => {
    setSubmissionError(null)

    try {
      await onSubmit(values)
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) {
        setSubmissionError('login.errors.invalidCredentials')
        return
      }

      if (
        error instanceof ApiError &&
        (error.status === 0 || error.status >= 500)
      ) {
        setSubmissionError('login.errors.connection')
        return
      }

      setSubmissionError('login.errors.generic')
    }
  }

  return (
    <div className={styles.wrapper}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>{t('login.eyebrow')}</p>
        <h1>{t('login.title')}</h1>
        <p className={styles.subtitle}>{t('login.subtitle')}</p>
      </header>

      <form
        className={styles.form}
        onSubmit={(event) => {
          void handleSubmit(handleValidSubmit)(event)
        }}
        noValidate
      >
        {submissionError && <Alert>{t(submissionError)}</Alert>}

        <TextField
          label={t('login.emailLabel')}
          placeholder={t('login.emailPlaceholder')}
          type="email"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          error={
            isLoginValidationKey(errors.email?.message)
              ? t(errors.email.message)
              : undefined
          }
          {...register('email')}
        />

        <TextField
          label={t('login.passwordLabel')}
          placeholder={t('login.passwordPlaceholder')}
          type={showPassword ? 'text' : 'password'}
          autoComplete="current-password"
          error={
            isLoginValidationKey(errors.password?.message)
              ? t(errors.password.message)
              : undefined
          }
          trailing={
            <button
              className={styles.passwordToggle}
              type="button"
              onClick={() => setShowPassword((current) => !current)}
              aria-label={
                showPassword
                  ? t('login.hidePassword')
                  : t('login.showPassword')
              }
              title={
                showPassword
                  ? t('login.hidePassword')
                  : t('login.showPassword')
              }
            >
              {showPassword ? <EyeOffIcon /> : <EyeIcon />}
            </button>
          }
          {...register('password')}
        />

        <Button type="submit" fullWidth loading={isSubmitting}>
          <span className={styles.submitContent}>
            {isSubmitting ? t('login.submitting') : t('login.submit')}
            {!isSubmitting && <ArrowRightIcon className={styles.submitIcon} />}
          </span>
        </Button>
      </form>

      <div className={styles.accountPrompt}>
        <span>{t('login.noAccount')}</span>
        <Button
          type="button"
          variant="text"
          onClick={() => setShowRegistrationNotice(true)}
        >
          {t('login.createAccount')}
        </Button>
      </div>

      {showRegistrationNotice && (
        <Alert tone="info">{t('login.accountPending')}</Alert>
      )}

      <div className={styles.secureNote}>
        <ShieldCheckIcon />
        <span>{t('login.secureNote')}</span>
      </div>
    </div>
  )
}
