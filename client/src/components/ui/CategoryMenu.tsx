import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { filterCategories } from '../../lib/transactionDraft'
import { categoryLabel, type Category } from '../../lib/types'
import { CategoryIcon } from './CategoryIcon'
import { CheckIcon, SearchIcon } from './icons'

type Props = {
  value: Category
  categories: Category[]
  onChoose: (category: Category) => void
}

/** Searchable categories: a list, or a grid of icons on phone. */
export function CategoryMenu({ value, categories, onChoose }: Props) {
  const { t } = useTranslation()
  const [query, setQuery] = useState('')
  const found = filterCategories(categories, query)

  return (
    <>
      <label className="picker-search">
        <SearchIcon />
        <input
          type="text"
          autoComplete="off"
          aria-label={t('month.transactions.searchCategories')}
          placeholder={t('home.search.label')}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </label>
      <div className="picker-options category-options">
        {found.map((category) => (
          <button
            key={category}
            type="button"
            data-option
            className="picker-option"
            aria-pressed={category === value}
            onClick={() => onChoose(category)}
          >
            <CategoryIcon category={category} />
            <span>{categoryLabel(category)}</span>
            {category === value ? <CheckIcon /> : null}
          </button>
        ))}
      </div>
      {found.length === 0 ? (
        <p className="picker-empty" role="status">
          {t('month.transactions.noCategory')}
        </p>
      ) : null}
    </>
  )
}
