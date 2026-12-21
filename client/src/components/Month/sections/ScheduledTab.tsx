import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { notifySuccess } from '../../../lib/notify'
import { clampBillingDay } from '../../../lib/runway'
import type { RecurringItem } from '../../../lib/types'
import { BillsMonthCalendar } from './BillsMonthCalendar'
import { ScheduledItemList } from './ScheduledItemList'

type Props = {
  year: number
  month: number
  label: string
  items: RecurringItem[]
  currency: string
  onTogglePaid: (item: RecurringItem) => void
  onEdit: (item: RecurringItem) => void
  onDelete: (item: RecurringItem) => void
  onToggleActive: (item: RecurringItem) => void
  onOpenAdd: () => void
}

export function ScheduledTab({
  year,
  month,
  label,
  items,
  currency,
  onTogglePaid,
  onEdit,
  onDelete,
  onToggleActive,
  onOpenAdd,
}: Props) {
  const { t } = useTranslation()

  const datedItems = useMemo(
    () =>
      items
        .filter((item) => item.billingDay != null)
        .sort((a, b) => {
          if (a.active !== b.active) return a.active ? -1 : 1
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
        .filter((item) => item.billingDay == null)
        .sort((a, b) => {
          if (a.active !== b.active) return a.active ? -1 : 1
          return a.name.localeCompare(b.name)
        }),
    [items],
  )

  const unpaidDays = useMemo(() => {
    const days = new Set<number>()
    for (const item of datedItems) {
      if (!item.active || item.paid || item.billingDay == null) continue
      days.add(clampBillingDay(item.billingDay, year, month))
    }
    return days
  }, [datedItems, year, month])

  const paidDays = useMemo(() => {
    const days = new Set<number>()
    for (const item of datedItems) {
      if (!item.active || !item.paid || item.billingDay == null) continue
      const day = clampBillingDay(item.billingDay, year, month)
      if (!unpaidDays.has(day)) days.add(day)
    }
    return days
  }, [datedItems, unpaidDays, year, month])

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

  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-[var(--line)] bg-[var(--panel)] px-4 py-8 text-center text-[var(--muted)]">
        {t('month.scheduled.empty')}{' '}
        <button
          type="button"
          onClick={onOpenAdd}
          className="font-semibold text-[var(--brand)] underline-offset-2 hover:underline"
        >
          {t('month.scheduled.emptyCta')}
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
        <ScheduledItemList
          year={year}
          month={month}
          title={t('month.scheduled.datedHeading')}
          empty={t('month.scheduled.datedEmpty')}
          items={datedItems}
          currency={currency}
          showDueDay
          onTogglePaid={handleTogglePaid}
          onEdit={onEdit}
          onDelete={onDelete}
          onToggleActive={onToggleActive}
        />
      </div>
      {undated.length > 0 ? (
        <ScheduledItemList
          year={year}
          month={month}
          title={t('month.bills.undatedHeading')}
          empty={t('month.scheduled.datedEmpty')}
          items={undated}
          currency={currency}
          onTogglePaid={handleTogglePaid}
          onEdit={onEdit}
          onDelete={onDelete}
          onToggleActive={onToggleActive}
        />
      ) : null}
    </div>
  )
}
