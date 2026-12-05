import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { clampBillingDay } from '../../../lib/runway'
import type { RecurringItem } from '../../../lib/types'
import { BillsDueSoon } from './BillsDueSoon'
import { BillsMonthCalendar } from './BillsMonthCalendar'
import { BillsPaidBanner } from './BillsPaidBanner'
import {
  BillsSavedBanner,
  type BillsSavedNotice,
} from './BillsSavedBanner'
import { BillsUndated } from './BillsUndated'

type Props = {
  year: number
  month: number
  label: string
  items: RecurringItem[]
  currency: string
  savedNotice?: BillsSavedNotice | null
  onClearSavedNotice?: () => void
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
  savedNotice = null,
  onClearSavedNotice,
  onTogglePaid,
  onOpenAdd,
}: Props) {
  const { t } = useTranslation()
  const [paidNoticeName, setPaidNoticeName] = useState<string | null>(null)

  useEffect(() => {
    if (!paidNoticeName) return
    const timer = window.setTimeout(() => setPaidNoticeName(null), 3600)
    return () => window.clearTimeout(timer)
  }, [paidNoticeName])

  useEffect(() => {
    if (!savedNotice) return
    setPaidNoticeName(null)
    const timer = window.setTimeout(() => onClearSavedNotice?.(), 3600)
    return () => window.clearTimeout(timer)
  }, [savedNotice, onClearSavedNotice])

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

  const undated = useMemo(
    () =>
      items
        .filter((item) => isBillLike(item) && item.billingDay == null)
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
      onClearSavedNotice?.()
      setPaidNoticeName(item.name)
    } else if (paidNoticeName === item.name) {
      setPaidNoticeName(null)
    }
    onTogglePaid(item)
  }

  const banner = savedNotice ? (
    <BillsSavedBanner notice={savedNotice} year={year} month={month} />
  ) : paidNoticeName ? (
    <BillsPaidBanner name={paidNoticeName} />
  ) : null

  if (datedBills.length === 0 && undated.length === 0) {
    return (
      <div className="flex flex-col gap-[14px]">
        {banner}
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
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-[14px]">
      {banner}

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
