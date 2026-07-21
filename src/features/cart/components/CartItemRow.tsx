import { useTranslation } from 'react-i18next'
import type { CartItem } from '@/features/cart/model/cart-types'
import { formatMoney } from '@/features/cart/model/format-money'
import type { PendingCartAction } from '@/features/cart/model/use-cart'
import { PackageIcon, TrashIcon } from '@/shared/ui/icons'
import styles from './CartItemRow.module.css'

interface CartItemRowProps {
  failed: boolean
  item: CartItem
  locale: string
  mutationPending: boolean
  onRemove: (productId: string) => Promise<void>
  onUpdate: (productId: string, quantity: number) => Promise<void>
  pendingAction: PendingCartAction | null
}

export function CartItemRow({
  failed,
  item,
  locale,
  mutationPending,
  onRemove,
  onUpdate,
  pendingAction,
}: CartItemRowProps) {
  const { t } = useTranslation()
  const updating =
    pendingAction?.type === 'update' &&
    pendingAction.productId === item.productId
  const removing =
    pendingAction?.type === 'remove' &&
    pendingAction.productId === item.productId

  return (
    <article className={styles.item} aria-busy={updating || removing}>
      <div className={styles.preview} aria-hidden="true">
        <PackageIcon />
      </div>

      <div className={styles.content}>
        <div className={styles.heading}>
          <div>
            <h3>{item.productName}</h3>
            <span>{item.sku}</span>
          </div>
          <strong>{formatMoney(item.lineTotal, item.currency, locale)}</strong>
        </div>

        <span className={styles.unitPrice}>
          {t('cart.unitPrice', {
            price: formatMoney(item.unitPrice, item.currency, locale),
          })}
        </span>

        <div className={styles.actions}>
          <div className={styles.quantity}>
            <button
              type="button"
              disabled={mutationPending || item.quantity <= 1}
              aria-label={t('cart.decrease', { name: item.productName })}
              onClick={() => void onUpdate(item.productId, item.quantity - 1)}
            >
              <span aria-hidden="true">−</span>
            </button>
            <output aria-label={t('cart.quantity', { name: item.productName })}>
              {item.quantity}
            </output>
            <button
              type="button"
              disabled={mutationPending || item.quantity >= 1_000}
              aria-label={t('cart.increase', { name: item.productName })}
              onClick={() => void onUpdate(item.productId, item.quantity + 1)}
            >
              <span aria-hidden="true">+</span>
            </button>
          </div>

          <button
            className={styles.remove}
            type="button"
            disabled={mutationPending}
            onClick={() => void onRemove(item.productId)}
          >
            <TrashIcon />
            {removing ? t('cart.removing') : t('cart.remove')}
          </button>
        </div>

        {updating && (
          <span className={styles.pending} role="status">
            {t('cart.updating')}
          </span>
        )}
        {failed && (
          <span className={styles.error} role="alert">
            {t('cart.actionError')}
          </span>
        )}
      </div>
    </article>
  )
}
