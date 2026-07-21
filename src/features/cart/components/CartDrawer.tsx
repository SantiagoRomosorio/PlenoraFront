import { useEffect, useRef, type MouseEvent } from 'react'
import { useTranslation } from 'react-i18next'
import type { Cart } from '@/features/cart/model/cart-types'
import { formatMoney } from '@/features/cart/model/format-money'
import type { PendingCartAction } from '@/features/cart/model/use-cart'
import { ApiError } from '@/shared/api/api-error'
import { Button } from '@/shared/ui/Button/Button'
import { PackageIcon, ShoppingCartIcon } from '@/shared/ui/icons'
import { CartItemRow } from './CartItemRow'
import styles from './CartDrawer.module.css'

interface CartDrawerProps {
  actionError: Error | null
  cart: Cart | undefined
  failedAction: PendingCartAction | null
  id: string
  isError: boolean
  isFetching: boolean
  isLoading: boolean
  isMutating: boolean
  onClose: () => void
  onRemove: (productId: string) => Promise<void>
  onRetry: () => Promise<unknown>
  onUpdate: (productId: string, quantity: number) => Promise<void>
  open: boolean
  pendingAction: PendingCartAction | null
}

export function CartDrawer({
  actionError,
  cart,
  failedAction,
  id,
  isError,
  isFetching,
  isLoading,
  isMutating,
  onClose,
  onRemove,
  onRetry,
  onUpdate,
  open,
  pendingAction,
}: CartDrawerProps) {
  const { i18n, t } = useTranslation()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const titleId = `${id}-title`
  const locale = i18n.resolvedLanguage ?? i18n.language ?? 'es'
  const items = cart?.items ?? []
  const itemCount = items.reduce((total, item) => total + item.quantity, 0)
  const currency =
    items.length > 0 && items.every((item) => item.currency === items[0]?.currency)
      ? items[0]?.currency
      : null

  const actionErrorMessage =
    actionError instanceof ApiError && actionError.status === 400
      ? t('cart.quantityError')
      : actionError instanceof ApiError && actionError.status === 404
        ? t('cart.changedError')
        : actionError instanceof ApiError && actionError.status === 503
          ? t('cart.serviceUnavailable')
          : t('cart.actionError')

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) {
      return
    }

    if (open && !dialog.open) {
      if (typeof dialog.showModal === 'function') {
        dialog.showModal()
      } else {
        dialog.setAttribute('open', '')
      }

      const focusFrame = requestAnimationFrame(() => {
        closeButtonRef.current?.focus()
      })

      return () => cancelAnimationFrame(focusFrame)
    }

    if (!open && dialog.open) {
      if (typeof dialog.close === 'function') {
        dialog.close()
      } else {
        dialog.removeAttribute('open')
      }
    }
  }, [open])

  const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) {
      onClose()
    }
  }

  return (
    <dialog
      className={styles.drawer}
      id={id}
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={handleBackdropClick}
      onClose={onClose}
    >
      {open && (
        <div className={styles.shell}>
          <header className={styles.header}>
            <div className={styles.titleGroup}>
              <span className={styles.titleIcon} aria-hidden="true">
                <ShoppingCartIcon />
              </span>
              <div>
                <h2 id={titleId}>{t('cart.title')}</h2>
                <p>
                  {isFetching && !isLoading
                    ? t('cart.refreshing')
                    : t('cart.itemCount', { count: itemCount })}
                </p>
              </div>
            </div>
            <button
              className={styles.close}
              type="button"
              ref={closeButtonRef}
              aria-label={t('cart.close')}
              onClick={onClose}
            >
              <span aria-hidden="true">×</span>
            </button>
          </header>

          <div className={styles.body}>
            {actionError && (
              <div className={styles.actionError} role="alert">
                {actionErrorMessage}
              </div>
            )}

            {isLoading && (
              <div className={styles.status} role="status">
                <span className={styles.spinner} aria-hidden="true" />
                <h3>{t('cart.loading')}</h3>
              </div>
            )}

            {isError && !isLoading && (
              <div className={styles.status} role="alert">
                <PackageIcon />
                <h3>{t('cart.loadErrorTitle')}</h3>
                <p>{t('cart.loadErrorDescription')}</p>
                <Button type="button" onClick={() => void onRetry()}>
                  {t('cart.retry')}
                </Button>
              </div>
            )}

            {!isLoading && !isError && items.length === 0 && (
              <div className={styles.status}>
                <PackageIcon />
                <h3>{t('cart.emptyTitle')}</h3>
                <p>{t('cart.emptyDescription')}</p>
              </div>
            )}

            {!isLoading && !isError && items.length > 0 && (
              <div className={styles.items}>
                {items.map((item) => (
                  <CartItemRow
                    failed={failedAction?.productId === item.productId}
                    item={item}
                    key={item.id}
                    locale={locale}
                    mutationPending={isMutating}
                    onRemove={onRemove}
                    onUpdate={onUpdate}
                    pendingAction={pendingAction}
                  />
                ))}
              </div>
            )}
          </div>

          {!isLoading && !isError && items.length > 0 && (
            <footer className={styles.footer}>
              {currency ? (
                <div className={styles.subtotal}>
                  <span>{t('cart.subtotal')}</span>
                  <strong>{formatMoney(cart?.total ?? 0, currency, locale)}</strong>
                </div>
              ) : (
                <p className={styles.currencyWarning}>{t('cart.mixedCurrencies')}</p>
              )}
              <Button type="button" fullWidth onClick={onClose}>
                {t('cart.continueShopping')}
              </Button>
            </footer>
          )}
        </div>
      )}
    </dialog>
  )
}
