import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { clampBillingDay } from '../../../lib/runway'
import type { RecurringItem } from '../../../lib/types'
import { BillsDueSoon } from './BillsDueSoon'
import { BillsMonthCalendar } from './BillsMonthCalendar'
import { BillsUndated } from './BillsUndated'

type Props = {
  year: number
  month: number
  label: string
  items: RecurringItem[]
  currency: string
  onTogglePaid: (item: RecurringItem) => void
  onOpenAdd: () => void
}

function isBillLike(item: RecurringItem): boolean {
  return item.active && item.direction === 'EXPENSE'
}

export function BillsTab({
  year,
  month,
  label,
  items,
  currency,
  onTogglePaid,
  onOpenAdd,
}: Props) {
  const { t } = useTranslation()

  const datedBills = useMemo(
    () =>
      items
        .filter((item) => isBillLike(item) && item.billingDay != null)
        .sort((a, b) => {
          const dayA = clampBillingDay(a.billingDay ?? 1, year, month)
          const dayB = clampBillingDay(b.billingDay ?? 1, year, month)
          if (dayA !== dayB) return dayA - dayB
          return a.name.localeCompare(b.name)
        }),
    [items, year, month],
  )

  const dueSoon = useMemo(
    () => datedBills.filter((item) => !item.paid),
    [datedBills],
  )

  const undated = useMemo(
    () =>
      items
        .filter((item) => isBillLike(item) && item.billingDay == null)
        .sort((a, b) => a.name.localeCompare(b.name)),
    [items],
  )

  const dueDays = useMemo(() => {
    const days = new Set<number>()
    for (const item of dueSoon) {
      if (item.billingDay != null) {
        days.add(clampBillingDay(item.billingDay, year, month))
      }
    }
    return days
  }, [dueSoon, year, month])

  const today = new Date()
  const todayDay =
    today.getFullYear() === year && today.getMonth() + 1 === month
      ? today.getDate()
      : null

  if (datedBills.length === 0 && undated.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-[#dbdfd3] bg-white px-4 py-8 text-center text-[#526054]">
        {t('month.bills.empty')}{' '}
        <button
          type="button"
          onClick={onOpenAdd}
          className="font-semibold text-[#233b2b] underline-offset-2 hover:underline"
        >
          {t('month.bills.emptyCta')}
        </button>
        .
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-[14px]">
      <div className="flex flex-col gap-[14px] lg:flex-row lg:items-start lg:gap-[18px]">
        <BillsMonthCalendar
          year={year}
          month={month}
          label={label}
          dueDays={dueDays}
          todayDay={todayDay}
        />
        <BillsDueSoon
          year={year}
          month={month}
          bills={dueSoon}
          currency={currency}
          onTogglePaid={onTogglePaid}
        />
      </div>
      <BillsUndated
        items={undated}
        currency={currency}
        onTogglePaid={onTogglePaid}
      />
    </div>
  )
}
