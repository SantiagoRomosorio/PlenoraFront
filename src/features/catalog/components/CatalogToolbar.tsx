import { useTranslation } from 'react-i18next'
import type { CatalogSort } from '@/features/catalog/model/filter-products'
import {
  ChoiceMenu,
  type ChoiceMenuOption,
} from '@/shared/ui/ChoiceMenu/ChoiceMenu'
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

export function CatalogToolbar({
  search,
  sort,
  resultCount,
  priceSortingAvailable,
  onSearchChange,
  onSortChange,
}: CatalogToolbarProps) {
  const { t } = useTranslation()
  const sortOptions: ChoiceMenuOption<CatalogSort>[] = [
    { value: 'name', label: t('catalog.sortName') },
  ]

  if (priceSortingAvailable) {
    sortOptions.push(
      { value: 'priceAsc', label: t('catalog.sortPriceAsc') },
      { value: 'priceDesc', label: t('catalog.sortPriceDesc') },
    )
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

      <div className={styles.sortField}>
        <span className={styles.sortLabel}>{t('catalog.sortLabel')}</span>
        <ChoiceMenu
          ariaLabel={t('catalog.sortLabel')}
          options={sortOptions}
          value={sort}
          onChange={onSortChange}
        />
      </div>
    </div>
  )
}
