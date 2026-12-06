import { useState } from 'react'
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
  const [menuOpen, setMenuOpen] = useState(false)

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
    <div
      className={`flex items-center gap-2.5 ${item.active ? '' : 'opacity-55'} ${
        menuOpen ? 'relative z-30' : ''
      }`}
    >
      <button
        type="button"
        onClick={() => onEdit(item)}
        className="flex min-w-0 flex-1 items-center gap-2.5 text-left"
      >
        <span className="flex min-w-0 flex-1 flex-col gap-[3px]">
          <span className="truncate text-sm font-semibold leading-[19px] text-[#202a20]">
            {item.name}
          </span>
          <span className="truncate text-xs leading-[17px] text-[#526054]">
            {t('month.plan.meta', { category, detail })}
          </span>
        </span>
        <span className="shrink-0 text-sm font-bold leading-[19px] tabular-nums text-[#202a20]">
          {formatMoney(item.amountCents, currency)}
        </span>
      </button>

      <ActionsMenu
        label={t('month.plan.itemActions')}
        onOpenChange={setMenuOpen}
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
