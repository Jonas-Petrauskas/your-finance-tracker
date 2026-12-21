import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { notifySuccess } from '../../../lib/notify'
import {
  datedScheduledItems,
  firstUnpaidOnDay,
  itemsOnScheduledDay,
  scheduledDaySets,
  undatedScheduledItems,
} from '../../../lib/scheduledLists'
import {
  defaultScheduledDay,
  scheduledDayHeading,
  scheduledWeekDays,
} from '../../../lib/scheduledWeek'
import type { RecurringItem } from '../../../lib/types'
import { BillsMonthCalendar } from './BillsMonthCalendar'
import { ScheduledAddButton } from './ScheduledAddButton'
import { ScheduledEmpty } from './ScheduledEmpty'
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
    () => datedScheduledItems(items, year, month),
    [items, year, month],
  )
  const undated = useMemo(() => undatedScheduledItems(items), [items])
  const { unpaidDays, paidDays } = useMemo(
    () => scheduledDaySets(datedItems, year, month),
    [datedItems, year, month],
  )

  const todayDay =
    today.getFullYear() === year && today.getMonth() + 1 === month
      ? today.getDate()
      : null

  const weekDays = useMemo(
    () => scheduledWeekDays(year, month, today),
    [year, month, today],
  )

  const dayItems = useMemo(
    () => itemsOnScheduledDay(datedItems, selectedDay, year, month),
    [datedItems, selectedDay, year, month],
  )

  const todayNote = useMemo(() => {
    if (todayDay == null) return null
    const dueToday = firstUnpaidOnDay(datedItems, todayDay, year, month)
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

  if (items.length === 0) {
    return <ScheduledEmpty onOpenAdd={onOpenAdd} />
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
        <ScheduledAddButton onOpenAdd={onOpenAdd} />
      </div>
    </div>
  )
}
