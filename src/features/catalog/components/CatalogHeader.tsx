import { useTranslation } from 'react-i18next'
import { CatalogAccountMenu } from './CatalogAccountMenu'
import { BrandMarkIcon } from '@/shared/ui/icons'
import styles from './CatalogHeader.module.css'

interface CatalogHeaderProps {
  userName: string
  onSignOut: () => void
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

        <CatalogAccountMenu userName={userName} onSignOut={onSignOut} />
      </div>
    </header>
  )
}
