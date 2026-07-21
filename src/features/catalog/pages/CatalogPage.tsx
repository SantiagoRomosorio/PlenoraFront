import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { CartDrawer } from '@/features/cart/components/CartDrawer'
import { CartTrigger } from '@/features/cart/components/CartTrigger'
import { useCart } from '@/features/cart/model/use-cart'
import { CatalogHeader } from '@/features/catalog/components/CatalogHeader'
import { CatalogToolbar } from '@/features/catalog/components/CatalogToolbar'
import { ProductCard } from '@/features/catalog/components/ProductCard'
import {
  canSortProductsByPrice,
  filterProducts,
  type CatalogSort,
} from '@/features/catalog/model/filter-products'
import { useProducts } from '@/features/catalog/model/use-products'
import { useAuth } from '@/features/auth/model/use-auth'
import { ApiError } from '@/shared/api/api-error'
import { Button } from '@/shared/ui/Button/Button'
import { BrandMarkIcon, PackageIcon } from '@/shared/ui/icons'
import styles from './CatalogPage.module.css'

const skeletonItems = Array.from({ length: 8 }, (_, index) => index)

export function CatalogPage() {
  const { i18n, t } = useTranslation()
  const { signOut, user } = useAuth()
  const cart = useCart()
  const productsQuery = useProducts()
  const cartDrawerId = useId()
  const cartTriggerRef = useRef<HTMLButtonElement>(null)
  const [cartOpen, setCartOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState<CatalogSort>('name')
  const priceSortingAvailable = useMemo(
    () => canSortProductsByPrice(productsQuery.data ?? []),
    [productsQuery.data],
  )
  const effectiveSort = priceSortingAvailable ? sort : 'name'
  const products = useMemo(
    () =>
      filterProducts(
        productsQuery.data ?? [],
        search,
        effectiveSort,
        i18n.resolvedLanguage,
      ),
    [effectiveSort, i18n.resolvedLanguage, productsQuery.data, search],
  )
  const activeProductCount = useMemo(
    () => productsQuery.data?.filter((product) => product.active).length ?? 0,
    [productsQuery.data],
  )

  useEffect(() => {
    document.title = `${t('common.brand')} | ${t('catalog.eyebrow')}`
  }, [t])

  const userName = user?.fullName ?? t('catalog.accountFallback')
  const forbidden =
    productsQuery.error instanceof ApiError &&
    productsQuery.error.status === 403

  const cartQuantities = useMemo(
    () =>
      new Map(
        (cart.cartQuery.data?.items ?? []).map((item) => [
          item.productId,
          item.quantity,
        ]),
      ),
    [cart.cartQuery.data?.items],
  )
  const cartItemCount = useMemo(
    () =>
      (cart.cartQuery.data?.items ?? []).reduce(
        (total, item) => total + item.quantity,
        0,
      ),
    [cart.cartQuery.data?.items],
  )

  const handleAddToCart = async (productId: string) => {
    try {
      await cart.addItem(productId)
    } catch {
      // La mutación conserva el error traducible en el estado del carrito.
    }
  }

  const handleUpdateCartItem = async (
    productId: string,
    quantity: number,
  ) => {
    try {
      await cart.updateQuantity(productId, quantity)
    } catch {
      // El panel muestra el error conservado por la mutación.
    }
  }

  const handleRemoveCartItem = async (productId: string) => {
    try {
      await cart.removeItem(productId)
    } catch {
      // El panel muestra el error conservado por la mutación.
    }
  }

  const handleCloseCart = () => {
    setCartOpen(false)
    cart.clearActionError()
    requestAnimationFrame(() => cartTriggerRef.current?.focus())
  }

  return (
    <div className={styles.page}>
      <CatalogHeader
        actions={
          <CartTrigger
            controls={cartDrawerId}
            count={cartItemCount}
            open={cartOpen}
            ref={cartTriggerRef}
            onClick={() => setCartOpen(true)}
          />
        }
        userName={userName}
        onSignOut={signOut}
      />

      <CartDrawer
        actionError={cart.actionError}
        cart={cart.cartQuery.data}
        failedAction={cart.failedAction}
        id={cartDrawerId}
        isError={cart.cartQuery.isError}
        isFetching={cart.cartQuery.isFetching}
        isLoading={cart.cartQuery.isPending}
        isMutating={cart.isMutating}
        open={cartOpen}
        pendingAction={cart.pendingAction}
        onClose={handleCloseCart}
        onRemove={handleRemoveCartItem}
        onRetry={() => cart.cartQuery.refetch()}
        onUpdate={handleUpdateCartItem}
      />

      <main className={styles.main}>
        <section className={styles.hero}>
          <div>
            <p className={styles.eyebrow}>{t('catalog.eyebrow')}</p>
            <h1>{t('catalog.title')}</h1>
            <p className={styles.subtitle}>{t('catalog.subtitle')}</p>
          </div>
          <div className={styles.heroMark} aria-hidden="true">
            <BrandMarkIcon />
          </div>
        </section>

        {!productsQuery.isPending && !productsQuery.isError && (
          <CatalogToolbar
            search={search}
            sort={effectiveSort}
            resultCount={products.length}
            priceSortingAvailable={priceSortingAvailable}
            onSearchChange={setSearch}
            onSortChange={setSort}
          />
        )}

        {productsQuery.isPending && (
          <section aria-label={t('catalog.loading')}>
            <p className="sr-only" aria-live="polite">
              {t('catalog.loading')}
            </p>
            <div className={styles.grid}>
              {skeletonItems.map((item) => (
                <div className={styles.skeleton} key={item} aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
              ))}
            </div>
          </section>
        )}

        {productsQuery.isError && (
          <section className={styles.statusPanel} role="alert">
            <PackageIcon />
            <h2>
              {forbidden
                ? t('catalog.forbiddenTitle')
                : t('catalog.errorTitle')}
            </h2>
            <p>
              {forbidden
                ? t('catalog.forbiddenDescription')
                : t('catalog.errorDescription')}
            </p>
            {!forbidden && (
              <Button
                type="button"
                onClick={() => void productsQuery.refetch()}
                loading={productsQuery.isFetching}
              >
                {t('catalog.retry')}
              </Button>
            )}
          </section>
        )}

        {!productsQuery.isPending &&
          !productsQuery.isError &&
          activeProductCount === 0 && (
            <CatalogEmptyState
              title={t('catalog.emptyTitle')}
              description={t('catalog.emptyDescription')}
            />
          )}

        {!productsQuery.isPending &&
          !productsQuery.isError &&
          activeProductCount > 0 &&
          products.length === 0 && (
            <CatalogEmptyState
              title={t('catalog.noResultsTitle')}
              description={t('catalog.noResultsDescription')}
            >
              <Button type="button" variant="secondary" onClick={() => setSearch('')}>
                {t('catalog.clearSearch')}
              </Button>
            </CatalogEmptyState>
          )}

        {products.length > 0 && (
          <section className={styles.grid}>
            {products.map((product) => (
              <ProductCard
                adding={
                  cart.pendingAction?.type === 'add' &&
                  cart.pendingAction.productId === product.id
                }
                cartBusy={cart.isMutating}
                cartError={
                  cart.failedAction?.type === 'add' &&
                  cart.failedAction.productId === product.id
                }
                cartQuantity={cartQuantities.get(product.id) ?? 0}
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
              />
            ))}
          </section>
        )}
      </main>
    </div>
  )
}

interface CatalogEmptyStateProps {
  title: string
  description: string
  children?: React.ReactNode
}

function CatalogEmptyState({
  title,
  description,
  children,
}: CatalogEmptyStateProps) {
  return (
    <section className={styles.statusPanel}>
      <PackageIcon />
      <h2>{title}</h2>
      <p>{description}</p>
      {children}
    </section>
  )
}
