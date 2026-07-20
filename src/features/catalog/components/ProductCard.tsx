import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { Product } from '@/features/catalog/model/catalog-types'
import { resolveProductImage } from '@/features/catalog/model/product-image-manifest'
import { PackageIcon } from '@/shared/ui/icons'
import styles from './ProductCard.module.css'

interface ProductCardProps {
  product: Product
}

function getTone(id: string) {
  const value = [...id].reduce((total, character) => {
    return total + character.charCodeAt(0)
  }, 0)

  return `tone${value % 4}`
}

export function ProductCard({ product }: ProductCardProps) {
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
      </div>
    </article>
  )
}
