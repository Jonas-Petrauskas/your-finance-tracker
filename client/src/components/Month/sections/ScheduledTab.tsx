import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { notifySuccess } from '../../../lib/notify'
import { clampBillingDay } from '../../../lib/runway'
import {
  defaultScheduledDay,
  scheduledDayHeading,
  scheduledWeekDays,
} from '../../../lib/scheduledWeek'
import type { RecurringItem } from '../../../lib/types'
import { BillsMonthCalendar } from './BillsMonthCalendar'
import { ScheduledItemList } from './ScheduledItemList'
import { ScheduledWeekStrip } from './ScheduledWeekStrip'

type Props = {
  year: number
  month: number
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
  items,
  currency,
  onTogglePaid,
  onEdit,
  onDelete,
  onToggleActive,
  onOpenAdd,
}: Props) {
  const { t, i18n } = useTranslation()
  const [today] = useState(() => new Date())
  const [selectedDay, setSelectedDay] = useState(() =>
    defaultScheduledDay(year, month, today),
  )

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

  const todayDay =
    today.getFullYear() === year && today.getMonth() + 1 === month
      ? today.getDate()
      : null

  const weekDays = useMemo(
    () => scheduledWeekDays(year, month, today),
    [year, month, today],
  )

  const dayItems = useMemo(
    () =>
      datedItems.filter(
        (item) =>
          item.billingDay != null &&
          clampBillingDay(item.billingDay, year, month) === selectedDay,
      ),
    [datedItems, selectedDay, year, month],
  )

  const todayNote = useMemo(() => {
    if (todayDay == null) return null
    const dueToday = datedItems.find(
      (item) =>
        item.active &&
        !item.paid &&
        item.billingDay != null &&
        clampBillingDay(item.billingDay, year, month) === todayDay,
    )
    if (!dueToday) return null
    const status =
      dueToday.direction === 'INCOME'
        ? t('month.bills.expectedBadge')
        : t('month.bills.unpaidBadge')
    return t('month.scheduled.todayNote', {
      name: dueToday.name,
      status: status.toLowerCase(),
    })
  }, [datedItems, todayDay, year, month, t])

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

  const addButton = (
    <button
      type="button"
      onClick={onOpenAdd}
      className="inline-flex min-h-12 w-full items-center justify-center rounded-[12px] bg-[var(--brand)] px-4 text-[15px] font-bold text-[var(--on-accent)]"
    >
      {t('month.scheduled.addButton')}
    </button>
  )

  if (items.length === 0) {
    return (
      <div className="flex flex-col gap-4">
        <div className="rounded-2xl border border-dashed border-[var(--line)] bg-[var(--panel)] px-4 py-8 text-center text-[var(--muted)]">
          {t('month.scheduled.empty')}
        </div>
        <div className="sticky bottom-[calc(80px+env(safe-area-inset-bottom,0px))] z-30 md:static">
          {addButton}
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-3 pb-2">
      <ScheduledWeekStrip
        days={weekDays}
        selectedDay={selectedDay}
        todayNote={todayNote}
        onSelectDay={setSelectedDay}
      />
      <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:gap-3.5">
        <BillsMonthCalendar
          year={year}
          month={month}
          unpaidDays={unpaidDays}
          paidDays={paidDays}
          todayDay={todayDay}
          selectedDay={selectedDay}
          onSelectDay={setSelectedDay}
        />
        <ScheduledItemList
          year={year}
          month={month}
          title={scheduledDayHeading(
            year,
            month,
            selectedDay,
            i18n.language,
          )}
          empty={t('month.scheduled.dayEmpty')}
          items={dayItems}
          currency={currency}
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
      <div className="sticky bottom-[calc(80px+env(safe-area-inset-bottom,0px))] z-30 bg-[var(--paper)] py-2 md:static md:bg-transparent md:py-0">
        {addButton}
      </div>
    </div>
  )
}
