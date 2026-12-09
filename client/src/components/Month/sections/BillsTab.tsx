import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { notifySuccess } from '../../../lib/notify'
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

/** Bills tracks due money-in and money-out. */
function isDueItem(item: RecurringItem): boolean {
  return (
    item.active &&
    (item.direction === 'EXPENSE' || item.direction === 'INCOME')
  )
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
        .filter((item) => isDueItem(item) && item.billingDay != null)
        .sort((a, b) => {
          const dayA = clampBillingDay(a.billingDay ?? 1, year, month)
          const dayB = clampBillingDay(b.billingDay ?? 1, year, month)
          if (dayA !== dayB) return dayA - dayB
          return a.name.localeCompare(b.name)
        }),
    [items, year, month],
  )

  const undated = useMemo(
    () =>
      items
        .filter((item) => isDueItem(item) && item.billingDay == null)
        .sort((a, b) => a.name.localeCompare(b.name)),
    [items],
  )

  const unpaidDays = useMemo(() => {
    const days = new Set<number>()
    for (const item of datedBills) {
      if (!item.paid && item.billingDay != null) {
        days.add(clampBillingDay(item.billingDay, year, month))
      }
    }
    return days
  }, [datedBills, year, month])

  const paidDays = useMemo(() => {
    const days = new Set<number>()
    for (const item of datedBills) {
      if (item.paid && item.billingDay != null) {
        const day = clampBillingDay(item.billingDay, year, month)
        if (!unpaidDays.has(day)) days.add(day)
      }
    }
    return days
  }, [datedBills, unpaidDays, year, month])

  const today = new Date()
  const todayDay =
    today.getFullYear() === year && today.getMonth() + 1 === month
      ? today.getDate()
      : null

  function handleTogglePaid(item: RecurringItem) {
    if (!item.paid) {
      const isIncome = item.direction === 'INCOME'
      notifySuccess({
        title: t(
          isIncome
            ? 'month.bills.receivedBannerTitle'
            : 'month.bills.paidBannerTitle',
          { name: item.name },
        ),
        hint: t(
          isIncome
            ? 'month.bills.receivedBannerHint'
            : 'month.bills.paidBannerHint',
        ),
      })
    }
    onTogglePaid(item)
  }

  if (datedBills.length === 0 && undated.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-[var(--line)] bg-[var(--panel)] px-4 py-8 text-center text-[var(--muted)]">
        {t('month.bills.empty')}{' '}
        <button
          type="button"
          onClick={onOpenAdd}
          className="font-semibold text-[var(--brand)] underline-offset-2 hover:underline"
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
          unpaidDays={unpaidDays}
          paidDays={paidDays}
          todayDay={todayDay}
        />
        <BillsDueSoon
          year={year}
          month={month}
          bills={datedBills}
          currency={currency}
          onTogglePaid={handleTogglePaid}
        />
      </div>
      <BillsUndated
        items={undated}
        currency={currency}
        onTogglePaid={handleTogglePaid}
      />
    </div>
  )
}
