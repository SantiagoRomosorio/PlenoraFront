import { forwardRef } from 'react'
import { useTranslation } from 'react-i18next'
import { ShoppingCartIcon } from '@/shared/ui/icons'
import styles from './CartTrigger.module.css'

interface CartTriggerProps {
  count: number
  controls: string
  open: boolean
  onClick: () => void
}

export const CartTrigger = forwardRef<HTMLButtonElement, CartTriggerProps>(
  function CartTrigger({ count, controls, open, onClick }, ref) {
    const { t } = useTranslation()
    const visibleCount = count > 99 ? '99+' : String(count)

    return (
      <button
        className={styles.trigger}
        type="button"
        ref={ref}
        aria-controls={controls}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={
          count > 0 ? t('cart.openWithCount', { count }) : t('cart.open')
        }
        onClick={onClick}
      >
        <ShoppingCartIcon />
        <span className={styles.label}>{t('cart.label')}</span>
        {count > 0 && (
          <span className={styles.badge} aria-hidden="true">
            {visibleCount}
          </span>
        )}
      </button>
    )
  },
)
