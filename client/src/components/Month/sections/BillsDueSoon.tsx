import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import iconCheck from '../../../assets/home/icon-check.svg'
import { formatMoney } from '../../../lib/format'
import { billDayLabel } from '../../../lib/homePulse'
import { clampBillingDay } from '../../../lib/runway'
import type { RecurringItem } from '../../../lib/types'

type Props = {
  year: number
  month: number
  bills: RecurringItem[]
  currency: string
  onTogglePaid: (item: RecurringItem) => void
}

export function BillsDueSoon({
  year,
  month,
  bills,
  currency,
  onTogglePaid,
}: Props) {
  const { t, i18n } = useTranslation()
  const [celebrateId, setCelebrateId] = useState<string | null>(null)

  useEffect(() => {
    if (!celebrateId) return
    const timer = window.setTimeout(() => setCelebrateId(null), 1400)
    return () => window.clearTimeout(timer)
  }, [celebrateId])

  const unpaidTotal = bills.reduce((sum, item) => sum + item.amountCents, 0)

  function handleMarkPaid(item: RecurringItem) {
    setCelebrateId(item.id)
    onTogglePaid(item)
  }

  return (
    <section className="flex min-w-0 flex-1 flex-col gap-2.5 rounded-2xl border border-[#dbdfd3] bg-white p-[15px]">
      <div className="flex flex-col gap-[5px]">
        <h2 className="text-[22px] font-bold leading-[30px] text-[#202a20]">
          {t('month.bills.dueSoon')}
        </h2>
        <p className="text-[13px] leading-[18px] text-[#526054]">
          {bills.length === 0
            ? t('month.bills.dueSoonEmpty')
            : t('month.bills.dueSoonSummary', {
                count: bills.length,
                amount: formatMoney(unpaidTotal, currency),
              })}
        </p>
      </div>

      {celebrateId ? (
        <p
          className="rounded-[10px] bg-[#e9f1db] px-3 py-2 text-sm font-medium text-[#233b2b]"
          role="status"
        >
          {t('month.bills.paidCelebrate')}
        </p>
      ) : null}

      {bills.map((item) => {
        const day = clampBillingDay(item.billingDay ?? 1, year, month)
        return (
          <div key={item.id} className="flex flex-col gap-2.5">
            <div className="h-px w-full bg-[#dbdfd3]" />
            <div
              className={`flex items-center gap-2.5 ${
                celebrateId === item.id ? 'rounded-[10px] bg-[#e9f1db]' : ''
              }`}
            >
              <div className="flex min-w-0 flex-1 flex-col gap-[3px]">
                <p className="truncate text-sm font-semibold leading-[19px] text-[#202a20]">
                  {item.name}
                </p>
                <p className="text-xs leading-[17px] text-[#526054]">
                  {billDayLabel(year, month, day, i18n.language)}
                </p>
              </div>
              <p className="shrink-0 text-sm font-bold leading-[19px] tabular-nums text-[#202a20]">
                {formatMoney(item.amountCents, currency)}
              </p>
            </div>

            <button
              type="button"
              onClick={() => handleMarkPaid(item)}
              className="inline-flex w-fit items-center justify-center gap-[7px] rounded-[10px] bg-[#ddf29b] px-[9px] py-[7px] text-xs font-semibold leading-[17px] text-[#202a20]"
            >
              <img
                src={iconCheck}
                alt=""
                width={15}
                height={15}
                className="size-[15px]"
              />
              {t('month.bills.markPaid')}
            </button>
          </div>
        )
      })}
    </section>
  )
}
