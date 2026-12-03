import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { formatMoney } from '../../lib/format'
import { buildBillingCalendar } from '../../lib/runway'
import { formatBillingDay, type RecurringItem } from '../../lib/types'

type Props = {
  year: number
  month: number
  items: RecurringItem[]
  currency: string
  onTogglePaid: (item: RecurringItem) => void
  onOpenAdd?: () => void
}

export function BillingCalendar({
  year,
  month,
  items,
  currency,
  onTogglePaid,
  onOpenAdd,
}: Props) {
  const { t } = useTranslation()
  const entries = buildBillingCalendar(year, month, items)
  const undated = items.filter((item) => item.active && item.billingDay == null)
  const today = new Date()
  const isCurrent =
    today.getFullYear() === year && today.getMonth() + 1 === month
  const todayDay = isCurrent ? today.getDate() : null
  const [celebrateId, setCelebrateId] = useState<string | null>(null)

  useEffect(() => {
    if (!celebrateId) return
    const timer = window.setTimeout(() => setCelebrateId(null), 1400)
    return () => window.clearTimeout(timer)
  }, [celebrateId])

  function handleTogglePaid(item: RecurringItem) {
    const markingPaid = !item.paid
    onTogglePaid(item)
    if (markingPaid) setCelebrateId(item.id)
  }

  const addButton =
    onOpenAdd != null ? (
      <button
        type="button"
        onClick={onOpenAdd}
        className="btn-primary px-3 py-1.5 text-sm"
      >
        {t('month.bills.addBill')}
      </button>
    ) : null

  if (entries.length === 0 && undated.length === 0) {
    return (
      <section className="rounded-xl border border-dashed border-(--line) bg-white/70 px-4 py-6 text-left text-(--muted)">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-(--ink)">
              {t('month.bills.title')}
            </h2>
            <p className="mt-2 text-sm">{t('month.bills.empty')}</p>
          </div>
          {addButton}
        </div>
        {onOpenAdd ? (
          <button
            type="button"
            onClick={onOpenAdd}
            className="mt-4 text-sm font-medium text-(--accent) underline-offset-2 hover:underline"
          >
            {t('month.bills.emptyCta')}
          </button>
        ) : null}
      </section>
    )
  }

  return (
    <section className="text-left">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="mb-1 text-lg font-semibold text-(--ink)">
            {t('month.bills.title')}
          </h2>
          <p className="text-sm text-(--muted)">{t('month.bills.hint')}</p>
        </div>
        {addButton}
      </div>
      {celebrateId ? (
        <p
          className="mb-3 rounded-md bg-(--income-soft) px-3 py-2 text-sm font-medium text-(--income)"
          role="status"
        >
          {t('month.bills.paidCelebrate')}
        </p>
      ) : null}
      <div className="grid gap-3">
        {entries.map((entry) => {
          const past = todayDay != null && entry.day < todayDay
          const dayOut = entry.items
            .filter((item) => item.direction === 'EXPENSE')
            .reduce((sum, item) => sum + item.amountCents, 0)
          return (
            <div
              key={entry.day}
              className={`surface-card px-4 py-3 ${
                todayDay === entry.day
                  ? 'border-(--left-border) ring-2 ring-(--left-soft)'
                  : ''
              } ${past ? 'opacity-70' : ''}`}
            >
              <div className="mb-2 flex items-center justify-between gap-2">
                <p className="text-sm font-semibold text-(--ink)">
                  {formatBillingDay(entry.day)}
                  {todayDay === entry.day ? (
                    <span className="ml-2 rounded bg-(--left-soft) px-1.5 py-0.5 text-xs font-semibold text-(--left)">
                      {t('common.today')}
                    </span>
                  ) : null}
                </p>
                <p className="text-sm text-(--muted)">
                  {t('month.bills.dayTotalOut', {
                    amount: formatMoney(dayOut, currency),
                  })}
                </p>
              </div>
              <ul className="grid gap-2">
                {entry.items.map((item) => (
                  <li
                    key={item.id}
                    className={`flex flex-wrap items-center justify-between gap-2 rounded-md text-sm transition ${
                      celebrateId === item.id
                        ? 'bg-(--income-soft) ring-1 ring-(--income-border)'
                        : ''
                    }`}
                  >
                    <span
                      className={
                        item.paid
                          ? 'text-(--muted) line-through'
                          : 'text-(--ink)'
                      }
                    >
                      {item.name}{' '}
                      <span className="text-(--muted)">
                        (
                        {item.direction === 'INCOME'
                          ? t('month.bills.flowIn')
                          : t('month.bills.flowOut')}{' '}
                        {formatMoney(item.amountCents, currency)})
                      </span>
                    </span>
                    <button
                      type="button"
                      className={
                        item.paid
                          ? 'rounded-md border border-(--line) bg-white px-2 py-1 text-xs'
                          : 'rounded-md border border-(--income-border) bg-(--income-soft) px-2 py-1 text-xs font-medium text-(--income)'
                      }
                      onClick={() => handleTogglePaid(item)}
                    >
                      {item.paid
                        ? t('month.bills.markUnpaid')
                        : t('month.bills.markPaid')}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
        {undated.length > 0 ? (
          <div className="surface-card px-4 py-3">
            <p className="mb-2 text-sm font-semibold text-(--ink)">
              {t('month.bills.undatedHeading')}
            </p>
            <ul className="grid gap-2">
              {undated.map((item) => (
                <li
                  key={item.id}
                  className={`flex flex-wrap items-center justify-between gap-2 rounded-md text-sm transition ${
                    celebrateId === item.id
                      ? 'bg-(--income-soft) ring-1 ring-(--income-border)'
                      : ''
                  }`}
                >
                  <span
                    className={
                      item.paid
                        ? 'text-(--muted) line-through'
                        : 'text-(--ink)'
                    }
                  >
                    {item.name}{' '}
                    <span className="text-(--muted)">
                      ({formatMoney(item.amountCents, currency)})
                    </span>
                  </span>
                  <button
                    type="button"
                    className={
                      item.paid
                        ? 'rounded-md border border-(--line) bg-white px-2 py-1 text-xs'
                        : 'rounded-md border border-(--income-border) bg-(--income-soft) px-2 py-1 text-xs font-medium text-(--income)'
                    }
                    onClick={() => handleTogglePaid(item)}
                  >
                    {item.paid
                      ? t('month.bills.markUnpaid')
                      : t('month.bills.markPaid')}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  )
}
