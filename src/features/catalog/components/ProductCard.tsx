import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { Product } from '@/features/catalog/model/catalog-types'
import { resolveProductImage } from '@/features/catalog/model/product-image-manifest'
import { Button } from '@/shared/ui/Button/Button'
import { CartPlusIcon, PackageIcon } from '@/shared/ui/icons'
import styles from './ProductCard.module.css'

interface ProductCardProps {
  adding: boolean
  cartBusy: boolean
  cartError: boolean
  cartQuantity: number
  onAddToCart: (productId: string) => Promise<void>
  product: Product
}

function getTone(id: string) {
  const value = [...id].reduce((total, character) => {
    return total + character.charCodeAt(0)
  }, 0)

  return `tone${value % 4}`
}

export function ProductCard({
  adding,
  cartBusy,
  cartError,
  cartQuantity,
  onAddToCart,
  product,
}: ProductCardProps) {
  const { i18n, t } = useTranslation()
  const [failedImageSku, setFailedImageSku] = useState<string | null>(null)
  const productImage = resolveProductImage(product.sku)
  const showProductImage = productImage && failedImageSku !== product.sku
  const locale = i18n.resolvedLanguage ?? i18n.language ?? 'es'
  const price = new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: product.currency,
  }).format(product.price)
  const inStock = product.stockQuantity > 0

  return (
    <article className={styles.card}>
      <div
        className={`${styles.preview} ${styles[getTone(product.id)]} ${showProductImage ? styles.withImage : ''}`}
      >
        {showProductImage ? (
          <img
            className={styles.productImage}
            src={productImage.src}
            alt=""
            width={productImage.width}
            height={productImage.height}
            loading="lazy"
            decoding="async"
            onError={() => setFailedImageSku(product.sku)}
          />
        ) : (
          <>
            <span className={styles.previewGlow} aria-hidden="true" />
            <PackageIcon aria-hidden="true" />
          </>
        )}
        <span className={styles.category}>{product.categoryName}</span>
      </div>

      <div className={styles.body}>
        <span className={styles.brand}>{product.brandName}</span>
        <h2>{product.name}</h2>
        <p>{product.description || t('catalog.noDescription')}</p>

        <div className={styles.footer}>
          <strong>{price}</strong>
          <span className={inStock ? styles.inStock : styles.outOfStock}>
            {inStock
              ? t('catalog.inStock', { count: product.stockQuantity })
              : t('catalog.outOfStock')}
          </span>
        </div>

        <div className={styles.cartAction}>
          <Button
            className={styles.cartButton}
            type="button"
            disabled={!inStock || cartBusy}
            fullWidth
            loading={adding}
            onClick={() => void onAddToCart(product.id)}
          >
            <CartPlusIcon />
            {adding
              ? t('cart.adding')
              : cartQuantity > 0
                ? t('cart.addAnother')
                : t('cart.add')}
          </Button>
          {cartQuantity > 0 && (
            <span className={styles.cartQuantity} aria-live="polite">
              {t('cart.inCart', { count: cartQuantity })}
            </span>
          )}
          {cartError && (
            <span className={styles.cartError} role="alert">
              {t('cart.addError')}
            </span>
          )}
        </div>
      </div>
    </article>
  )
}
