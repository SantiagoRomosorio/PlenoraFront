import type { ChangeEvent } from 'react'
import { useTranslation } from 'react-i18next'
import type { CatalogSort } from '@/features/catalog/model/filter-products'
import { SearchIcon } from '@/shared/ui/icons'
import styles from './CatalogToolbar.module.css'

interface CatalogToolbarProps {
  search: string
  sort: CatalogSort
  resultCount: number
  priceSortingAvailable: boolean
  onSearchChange: (value: string) => void
  onSortChange: (value: CatalogSort) => void
}

function isCatalogSort(value: string): value is CatalogSort {
  return value === 'name' || value === 'priceAsc' || value === 'priceDesc'
}

export function CatalogToolbar({
  search,
  sort,
  resultCount,
  priceSortingAvailable,
  onSearchChange,
  onSortChange,
}: CatalogToolbarProps) {
  const { t } = useTranslation()

  const handleSortChange = (event: ChangeEvent<HTMLSelectElement>) => {
    if (isCatalogSort(event.target.value)) {
      onSortChange(event.target.value)
    }
  }

  return (
    <div className={styles.toolbar}>
      <label className={styles.searchField}>
        <span className="sr-only">{t('catalog.searchLabel')}</span>
        <SearchIcon />
        <input
          type="search"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder={t('catalog.searchPlaceholder')}
        />
      </label>

      <div className={styles.results} aria-live="polite">
        {t('catalog.results', { count: resultCount })}
      </div>

      <label className={styles.sortField}>
        <span>{t('catalog.sortLabel')}</span>
        <select value={sort} onChange={handleSortChange}>
          <option value="name">{t('catalog.sortName')}</option>
          {priceSortingAvailable && (
            <>
              <option value="priceAsc">{t('catalog.sortPriceAsc')}</option>
              <option value="priceDesc">{t('catalog.sortPriceDesc')}</option>
            </>
          )}
        </select>
      </label>
    </div>
  )
}
