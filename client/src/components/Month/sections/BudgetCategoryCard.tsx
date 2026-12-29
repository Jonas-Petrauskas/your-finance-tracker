import { useTranslation } from 'react-i18next'
import { capProgress } from '../../../lib/budgetProgress'
import { formatMoney } from '../../../lib/format'
import { categoryLabel, type CategoryBudget } from '../../../lib/types'
import { ActionsMenu } from '../../ui/ActionsMenu'

type Props = {
  budget: CategoryBudget
  spentCents: number
  currency: string
  onEdit: () => void
  onDelete: () => void
}

export function BudgetCategoryCard({
  budget,
  spentCents,
  currency,
  onEdit,
  onDelete,
}: Props) {
  const { t } = useTranslation()
  const progress = capProgress(spentCents, budget.amountCents)
  const remaining = formatMoney(Math.abs(progress.leftCents), currency)

  return (
    <article className="flex min-h-[148px] flex-col rounded-[18px] border border-[var(--line)] bg-[var(--panel)] p-[18px]">
      <div className="flex items-start justify-between gap-2">
        <button type="button" onClick={onEdit} className="min-w-0 flex-1 text-left">
          <h2 className="display text-[18px] font-bold leading-6 text-[var(--ink)]">
            {categoryLabel(budget.category)}
          </h2>
          <p
            className={`display mt-2 text-[24px] font-bold leading-none tracking-[-0.03em] tabular-nums lg:text-[28px] ${
              progress.over ? 'text-[var(--expense)]' : 'text-[var(--ink)]'
            }`}
          >
            {progress.over
              ? t('month.budgets.overCap', { amount: remaining })
              : t('month.budgets.leftCap', { amount: remaining })}
          </p>
          <p className="mt-2 text-[13px] leading-5 text-[var(--muted)]">
            {t('month.budgets.spentCap', {
              spent: formatMoney(spentCents, currency),
              cap: formatMoney(budget.amountCents, currency),
            })}
          </p>
        </button>
        <ActionsMenu
          label={t('month.budgets.itemActions')}
          items={[
            { id: 'edit', label: t('common.edit'), onSelect: onEdit },
            {
              id: 'delete',
              label: t('common.delete'),
              onSelect: onDelete,
              tone: 'danger',
            },
          ]}
        />
      </div>
      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-[var(--panel-raised)]">
        <div
          className={`h-full ${
            progress.over ? 'bg-[var(--expense)]' : 'bg-[var(--brand)]'
          }`}
          style={{ width: `${progress.usedPct}%` }}
        />
      </div>
    </article>
  )
}
