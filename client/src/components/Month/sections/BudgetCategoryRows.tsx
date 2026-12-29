import { useTranslation } from 'react-i18next'
import { capProgress } from '../../../lib/budgetProgress'
import { formatMoney } from '../../../lib/format'
import { categoryLabel, type CategoryBudget } from '../../../lib/types'
import { ActionsMenu } from '../../ui/ActionsMenu'

type Row = {
  budget: CategoryBudget
  spentCents: number
}

type Props = {
  rows: Row[]
  currency: string
  onEdit: (budget: CategoryBudget) => void
  onDelete: (budget: CategoryBudget) => void
}

export function BudgetCategoryRows({
  rows,
  currency,
  onEdit,
  onDelete,
}: Props) {
  const { t } = useTranslation()

  return (
    <section className="rounded-[18px] border border-[var(--line)] bg-[var(--panel)] px-[18px] py-1">
      {rows.map(({ budget, spentCents }) => {
        const progress = capProgress(spentCents, budget.amountCents)
        const remaining = formatMoney(Math.abs(progress.leftCents), currency)
        const meta = progress.over
          ? t('month.budgets.rowOver', {
              spent: formatMoney(spentCents, currency),
              cap: formatMoney(budget.amountCents, currency),
              amount: remaining,
            })
          : t('month.budgets.rowLeft', {
              spent: formatMoney(spentCents, currency),
              cap: formatMoney(budget.amountCents, currency),
              amount: remaining,
            })

        return (
          <div
            key={budget.id}
            className="flex min-h-11 items-center justify-between gap-3 border-t border-[var(--line)] py-3 first:border-t-0"
          >
            <button
              type="button"
              onClick={() => onEdit(budget)}
              className="flex min-w-0 flex-1 flex-col gap-1 text-left lg:flex-row lg:items-center lg:justify-between"
            >
              <span className="text-[15px] font-semibold text-[var(--ink)]">
                {categoryLabel(budget.category)}
              </span>
              <span
                className={`text-[13px] leading-5 ${
                  progress.over ? 'text-[var(--expense)]' : 'text-[var(--muted)]'
                }`}
              >
                {meta}
              </span>
            </button>
            <ActionsMenu
              label={t('month.budgets.itemActions')}
              items={[
                {
                  id: 'edit',
                  label: t('common.edit'),
                  onSelect: () => onEdit(budget),
                },
                {
                  id: 'delete',
                  label: t('common.delete'),
                  onSelect: () => onDelete(budget),
                  tone: 'danger',
                },
              ]}
            />
          </div>
        )
      })}
    </section>
  )
}
