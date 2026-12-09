import { useTranslation } from 'react-i18next'
import { formatMoney } from '../../../lib/format'
import { billDayLabel } from '../../../lib/homePulse'
import { categoryLabel, type RecurringItem } from '../../../lib/types'
import { ActionsMenu } from '../../ui/ActionsMenu'

type Props = {
  item: RecurringItem
  currency: string
  year: number
  month: number
  onEdit: (item: RecurringItem) => void
  onDelete: (item: RecurringItem) => void
  onToggleActive: (item: RecurringItem) => void
}

export function PlanItemRow({
  item,
  currency,
  year,
  month,
  onEdit,
  onDelete,
  onToggleActive,
}: Props) {
  const { t, i18n } = useTranslation()

  const category =
    item.direction === 'INCOME'
      ? t('common.direction.income')
      : categoryLabel(item.category)

  let detail: string
  if (!item.active) {
    detail = t('month.plan.metaTurnedOff')
  } else if (item.oneOff) {
    detail = t('month.plan.metaOneOff')
  } else if (item.billingDay != null) {
    detail = t('month.plan.metaDue', {
      date: billDayLabel(year, month, item.billingDay, i18n.language),
    })
  } else {
    detail = t('month.plan.metaMonthly')
  }

  return (
    <div className="flex items-center gap-2.5">
      <div
        className={`flex min-w-0 flex-1 items-center gap-2.5 rounded-[10px] px-2.5 py-2 ${
          item.active ? '' : 'bg-[var(--bank-soft)]'
        }`}
      >
        <div className="flex min-w-0 flex-1 flex-col gap-[3px]">
          <div className="flex min-w-0 items-center gap-1.5">
            <p
              className={`truncate text-sm font-semibold leading-[19px] ${
                item.active ? 'text-[var(--ink)]' : 'text-[var(--muted)]'
              }`}
            >
              {item.name}
            </p>
            {!item.active ? (
              <span className="shrink-0 rounded-md bg-[var(--line)] px-1.5 py-0.5 text-[10px] font-bold uppercase leading-[14px] tracking-[0.04em] text-[var(--muted)]">
                {t('month.plan.statusOff')}
              </span>
            ) : null}
          </div>
          <p className="truncate text-xs leading-[17px] text-[var(--muted)]">
            {t('month.plan.meta', { category, detail })}
          </p>
        </div>
        <p
          className={`shrink-0 text-sm font-bold leading-[19px] tabular-nums ${
            item.active
              ? 'text-[var(--ink)]'
              : 'text-[var(--muted)] line-through decoration-[var(--muted)]/70 decoration-2'
          }`}
        >
          {formatMoney(item.amountCents, currency)}
        </p>
      </div>

      <ActionsMenu
        label={t('month.plan.itemActions')}
        items={[
          {
            id: 'edit',
            label: t('common.edit'),
            onSelect: () => onEdit(item),
          },
          {
            id: 'toggle',
            label: item.active ? t('common.disable') : t('common.enable'),
            onSelect: () => onToggleActive(item),
          },
          {
            id: 'delete',
            label: t('common.delete'),
            onSelect: () => onDelete(item),
            tone: 'danger',
          },
        ]}
      />
    </div>
  )
}
