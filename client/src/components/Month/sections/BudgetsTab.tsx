import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { spentForCategory, splitCategoryCaps } from '../../../lib/budgetProgress'
import {
  categoriesForBudget,
  categoryLabel,
  type CategoryBudget,
  type RecurringItem,
  type Transaction,
} from '../../../lib/types'
import { BudgetCapHero } from './BudgetCapHero'
import { BudgetCategoryCard } from './BudgetCategoryCard'
import { BudgetCategoryRows } from './BudgetCategoryRows'

type Props = {
  monthCapCents: number | null
  budgets: CategoryBudget[]
  items: RecurringItem[]
  transactions: Transaction[]
  expenseCents: number
  currency: string
  formError?: string | null
  onAdd: () => void
  onEditMonth: () => void
  onEditCategory: (budget: CategoryBudget) => void
  onDeleteMonth: () => void
  onDeleteCategory: (budget: CategoryBudget) => void
}

export function BudgetsTab({
  monthCapCents,
  budgets,
  items,
  transactions,
  expenseCents,
  currency,
  formError,
  onAdd,
  onEditMonth,
  onEditCategory,
  onDeleteMonth,
  onDeleteCategory,
}: Props) {
  const { t } = useTranslation()

  const ordered = useMemo(
    () =>
      [...budgets].sort((a, b) =>
        categoryLabel(a.category).localeCompare(categoryLabel(b.category)),
      ),
    [budgets],
  )
  const { featured, later } = splitCategoryCaps(ordered)
  const usedCategories = budgets.map((budget) => budget.category)
  const empty = monthCapCents == null && budgets.length === 0
  const canAdd =
    monthCapCents == null || usedCategories.length < categoriesForBudget().length

  return (
    <div className="flex flex-col gap-3 pb-2">
      {empty ? (
        <p className="rounded-[18px] border border-[var(--line)] bg-[var(--panel)] p-5 text-[15px] leading-6 text-[var(--muted)]">
          {t('month.budgets.empty')}
        </p>
      ) : null}

      {monthCapCents != null ? (
        <BudgetCapHero
          spentCents={expenseCents}
          capCents={monthCapCents}
          currency={currency}
          onEdit={onEditMonth}
          onDelete={onDeleteMonth}
        />
      ) : null}

      {featured.length > 0 ? (
        <div className="grid gap-3 lg:grid-cols-3">
          {featured.map((budget) => (
            <BudgetCategoryCard
              key={budget.id}
              budget={budget}
              spentCents={spentForCategory(items, transactions, budget.category)}
              currency={currency}
              onEdit={() => onEditCategory(budget)}
              onDelete={() => onDeleteCategory(budget)}
            />
          ))}
        </div>
      ) : null}

      {later.length > 0 ? (
        <BudgetCategoryRows
          rows={later.map((budget) => ({
            budget,
            spentCents: spentForCategory(items, transactions, budget.category),
          }))}
          currency={currency}
          onEdit={onEditCategory}
          onDelete={onDeleteCategory}
        />
      ) : null}

      {!canAdd ? (
        <p className="text-[13px] leading-5 text-[var(--muted)]">
          {t('month.budgets.allCapsSet')}
        </p>
      ) : null}

      {formError ? (
        <p className="text-sm text-[var(--expense)]">{formError}</p>
      ) : null}

      <div className="sticky bottom-[calc(80px+env(safe-area-inset-bottom,0px))] z-30 bg-[var(--paper)] py-2 md:static md:bg-transparent md:py-0">
        <button
          type="button"
          onClick={onAdd}
          disabled={!canAdd}
          className="inline-flex min-h-12 w-full items-center justify-center rounded-[12px] bg-[var(--brand)] px-4 text-[15px] font-bold text-[var(--on-accent)] disabled:opacity-50"
        >
          {t('month.budgets.addButton')}
        </button>
      </div>
    </div>
  )
}
