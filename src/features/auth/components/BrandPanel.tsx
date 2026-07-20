import { useTranslation } from 'react-i18next'
import {
  BrandMarkIcon,
  PackageIcon,
  ShieldCheckIcon,
} from '@/shared/ui/icons'
import styles from './BrandPanel.module.css'

export function BrandPanel() {
  const { t } = useTranslation()

  return (
    <aside className={styles.panel}>
      <div className={styles.glowOne} aria-hidden="true" />
      <div className={styles.glowTwo} aria-hidden="true" />
      <div className={styles.dotGrid} aria-hidden="true" />

      <div className={styles.brand}>
        <BrandMarkIcon className={styles.brandMark} />
        <span>{t('common.brand')}</span>
      </div>

      <div className={styles.content}>
        <p className={styles.eyebrow}>{t('brandPanel.eyebrow')}</p>
        <h2>{t('brandPanel.title')}</h2>
        <p className={styles.description}>{t('brandPanel.description')}</p>

        <div className={styles.benefits}>
          <div className={styles.benefit}>
            <span className={styles.benefitIcon}>
              <ShieldCheckIcon />
            </span>
            <span>{t('brandPanel.secure')}</span>
          </div>
          <div className={styles.benefit}>
            <span className={styles.benefitIcon}>
              <PackageIcon />
            </span>
            <span>{t('brandPanel.tracking')}</span>
          </div>
        </div>
      </div>

      <div className={styles.orderCard} aria-hidden="true">
        <div className={styles.productPreview}>
          <span />
          <span />
          <span />
        </div>
        <div className={styles.cardCopy}>
          <strong>{t('brandPanel.cardTitle')}</strong>
          <span>{t('brandPanel.cardStatus')}</span>
        </div>
        <span className={styles.check}>✓</span>
      </div>
    </aside>
  )
}
