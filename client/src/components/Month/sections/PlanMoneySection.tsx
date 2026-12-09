import { useTranslation } from 'react-i18next'
import { formatMoney } from '../../../lib/format'
import type { RecurringItem } from '../../../lib/types'
import { PlanItemRow } from './PlanItemRow'

type Props = {
  title: string
  items: RecurringItem[]
  currency: string
  year: number
  month: number
  showInactiveNote?: boolean
  onEdit: (item: RecurringItem) => void
  onDelete: (item: RecurringItem) => void
  onToggleActive: (item: RecurringItem) => void
}

export function PlanMoneySection({
  title,
  items,
  currency,
  year,
  month,
  showInactiveNote = false,
  onEdit,
  onDelete,
  onToggleActive,
}: Props) {
  const { t } = useTranslation()
  const plannedCents = items
    .filter((item) => item.active)
    .reduce((sum, item) => sum + item.amountCents, 0)
  const hasInactive = items.some((item) => !item.active)

  if (items.length === 0) return null

  return (
    <section className="flex min-w-0 flex-1 flex-col gap-[11px] rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-4">
      <div className="flex flex-col gap-[5px]">
        <h2 className="text-[22px] font-bold leading-[30px] text-[var(--ink)]">
          {title}
        </h2>
        <p className="text-[13px] leading-[18px] text-[var(--muted)]">
          {t('month.plan.plannedTotal', {
            amount: formatMoney(plannedCents, currency),
          })}
        </p>
      </div>

      {items.map((item, index) => (
        <div key={item.id} className="flex flex-col gap-[11px]">
          {index > 0 || items.length > 1 ? (
            <div className="h-px w-full bg-[var(--line)]" />
          ) : null}
          <PlanItemRow
            item={item}
            currency={currency}
            year={year}
            month={month}
            onEdit={onEdit}
            onDelete={onDelete}
            onToggleActive={onToggleActive}
          />
        </div>
      ))}

      {showInactiveNote && hasInactive ? (
        <p className="text-xs leading-[17px] text-[var(--muted)]">
          {t('month.plan.inactiveNote')}
        </p>
      ) : null}
    </section>
  )
}
