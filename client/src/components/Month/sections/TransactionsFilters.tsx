import { useTranslation } from 'react-i18next'
import { SelectMenu } from '../../ui/SelectMenu'
import type { Category } from '../../../lib/types'

type Props = {
  query: string
  onQuery: (value: string) => void
  periodValue: string
  periodOptions: Array<{ value: string; label: string }>
  onPeriod: (value: string) => void
  category: Category | 'ALL'
  categories: Category[]
  categoryName: (category: Category) => string
  onCategory: (value: Category | 'ALL') => void
}

export function TransactionsFilters({
  query,
  onQuery,
  periodValue,
  periodOptions,
  onPeriod,
  category,
  categories,
  categoryName,
  onCategory,
}: Props) {
  const { t } = useTranslation()

  return (
    <div className="flex flex-col gap-2 lg:flex-row lg:items-center">
      <div className="relative min-w-0 flex-1">
        <input
          type="search"
          value={query}
          onChange={(event) => onQuery(event.target.value)}
          placeholder={t('month.transactions.searchPlaceholder')}
          aria-label={t('month.transactions.searchPlaceholder')}
          className={`min-h-11 w-full rounded-[12px] border border-[var(--line)] bg-[var(--panel)] py-2.5 text-[14px] font-medium leading-5 text-[var(--ink)] outline-none placeholder:text-[var(--muted)] focus:border-[var(--brand)] ${
            query ? 'pr-16 pl-3.5' : 'px-3.5'
          }`}
        />
        {query ? (
          <button
            type="button"
            onClick={() => onQuery('')}
            className="absolute top-1/2 right-2 inline-flex min-h-11 min-w-11 -translate-y-1/2 items-center justify-center text-[13px] font-semibold text-[var(--muted)]"
          >
            {t('month.transactions.searchClear')}
          </button>
        ) : null}
      </div>
      <div className="flex flex-wrap gap-2 lg:flex-nowrap">
        <div className="min-h-11 max-w-full min-w-0 flex-auto lg:w-[172px] lg:flex-none">
          <SelectMenu
            value={periodValue}
            options={periodOptions}
            onChange={onPeriod}
          />
        </div>
        <div className="min-h-11 max-w-full min-w-0 flex-auto lg:w-[196px] lg:flex-none">
          <SelectMenu
            value={category}
            options={[
              {
                value: 'ALL',
                label: t('month.transactions.allCategories'),
              },
              ...categories.map((item) => ({
                value: item,
                label: categoryName(item),
              })),
            ]}
            onChange={onCategory}
          />
        </div>
      </div>
    </div>
  )
}
