import { useTranslation } from 'react-i18next'
import { capProgress } from '../../../lib/budgetProgress'
import { formatMoney } from '../../../lib/format'
import { ActionsMenu } from '../../ui/ActionsMenu'

type Props = {
  spentCents: number
  capCents: number
  currency: string
  onEdit: () => void
  onDelete: () => void
}

export function BudgetCapHero({
  spentCents,
  capCents,
  currency,
  onEdit,
  onDelete,
}: Props) {
  const { t } = useTranslation()
  const progress = capProgress(spentCents, capCents)
  const remaining = formatMoney(Math.abs(progress.leftCents), currency)

  return (
    <section className="rounded-[18px] border border-[var(--line)] bg-[var(--panel-raised)] p-5">
      <div className="flex items-start justify-between gap-3">
        <button type="button" onClick={onEdit} className="min-w-0 flex-1 text-left">
          <p className="text-[13px] leading-5 text-[var(--muted)] lg:text-sm">
            {progress.over
              ? t('month.budgets.overMonthCap')
              : t('month.budgets.leftMonthCap')}
          </p>
          <p
            className={`display mt-1 text-[36px] font-bold leading-none tracking-[-0.04em] tabular-nums lg:text-[42px] ${
              progress.over ? 'text-[var(--expense)]' : 'text-[var(--ink)]'
            }`}
          >
            {remaining}
          </p>
          <p className="mt-2 text-[13px] leading-5 text-[var(--muted)] lg:text-sm">
            {t('month.budgets.spentMonthCap', {
              spent: formatMoney(spentCents, currency),
              cap: formatMoney(capCents, currency),
            })}
          </p>
        </button>
        <ActionsMenu
          label={t('month.budgets.monthCapActions')}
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
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-[var(--panel)]">
        <div
          className={`h-full ${
            progress.over ? 'bg-[var(--expense)]' : 'bg-[var(--paid)]'
          }`}
          style={{ width: `${progress.usedPct}%` }}
        />
      </div>
    </section>
  )
}
