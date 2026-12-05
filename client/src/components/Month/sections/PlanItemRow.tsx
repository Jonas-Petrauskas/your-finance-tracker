import { useTranslation } from 'react-i18next'
import iconDots from '../../../assets/home/icon-dots.svg'
import { formatMoney } from '../../../lib/format'
import { billDayLabel } from '../../../lib/homePulse'
import { categoryLabel, type RecurringItem } from '../../../lib/types'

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
    <div
      className={`flex items-center gap-2.5 ${item.active ? '' : 'opacity-55'}`}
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

      <details className="relative shrink-0">
        <summary
          className="flex cursor-pointer list-none items-center rounded-[7px] bg-[#f0f2e9] p-[7px] marker:content-none [&::-webkit-details-marker]:hidden"
          aria-label={t('month.plan.itemActions')}
        >
          <img
            src={iconDots}
            alt=""
            width={17}
            height={17}
            className="size-[17px]"
          />
        </summary>
        <div className="absolute top-full right-0 z-10 mt-1 min-w-[140px] overflow-hidden rounded-[10px] border border-[#dbdfd3] bg-white py-1 shadow-sm">
          <button
            type="button"
            className="block w-full px-3 py-2 text-left text-sm text-[#202a20] hover:bg-[#f0f2e9]"
            onClick={() => onEdit(item)}
          >
            {t('common.edit')}
          </button>
          <button
            type="button"
            className="block w-full px-3 py-2 text-left text-sm text-[#202a20] hover:bg-[#f0f2e9]"
            onClick={() => onToggleActive(item)}
          >
            {item.active ? t('common.disable') : t('common.enable')}
          </button>
          <button
            type="button"
            className="block w-full px-3 py-2 text-left text-sm text-[#d6453a] hover:bg-[#ffe1dc]"
            onClick={() => onDelete(item)}
          >
            {t('common.delete')}
          </button>
        </div>
      </details>
    </div>
  )
}
