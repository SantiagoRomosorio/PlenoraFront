import { useTranslation } from 'react-i18next'
import { Button } from '@/shared/ui/Button/Button'
import { BrandMarkIcon, LogOutIcon } from '@/shared/ui/icons'
import styles from './CatalogHeader.module.css'

interface CatalogHeaderProps {
  userName: string
  onSignOut: () => void
}

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toLocaleUpperCase())
    .join('')
}

export function CatalogHeader({ userName, onSignOut }: CatalogHeaderProps) {
  const { t } = useTranslation()

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <BrandMarkIcon className={styles.logo} />
          <span>{t('common.brand')}</span>
        </div>

        <div className={styles.account}>
          <span className={styles.greeting}>
            {t('catalog.greeting', { name: userName })}
          </span>
          <span className={styles.avatar} aria-hidden="true">
            {getInitials(userName)}
          </span>
          <Button type="button" variant="secondary" onClick={onSignOut}>
            <LogOutIcon className={styles.logoutIcon} />
            <span className={styles.logoutText}>{t('common.signOut')}</span>
          </Button>
        </div>
      </div>
    </header>
  )
}
