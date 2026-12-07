import { useTranslation } from 'react-i18next'
import { formatMoney } from '../../../lib/format'
import type { MonthlySummary } from '../../../lib/types'

type Props = {
  summary: MonthlySummary
  currency: string
}

export function OverviewCashflow({ summary, currency }: Props) {
  const { t } = useTranslation()
  const leftNegative = summary.leftCents < 0

  const cards = [
    {
      key: 'in',
      label: t('month.overview.moneyIn'),
      value: formatMoney(summary.incomeCents, currency),
      className: 'bg-white',
      valueClass: 'text-[#202a20]',
    },
    {
      key: 'out',
      label: t('month.overview.moneyOut'),
      value: formatMoney(summary.expenseCents, currency),
      className: 'bg-white',
      valueClass: 'text-[#202a20]',
    },
    {
      key: 'left',
      label: t('month.overview.leftOver'),
      value: formatMoney(summary.leftCents, currency),
      className: leftNegative ? 'bg-[#ffe1dc]' : 'bg-[#e9f1db]',
      valueClass: leftNegative ? 'text-[#d6453a]' : 'text-[#202a20]',
    },
  ] as const

  return (
    <section className="flex gap-2">
      {cards.map((card) => (
        <div
          key={card.key}
          className={`flex min-w-0 flex-1 flex-col gap-1 rounded-2xl border border-[#dbdfd3] px-2.5 py-3 sm:gap-1.5 sm:p-4 ${card.className}`}
        >
          <p className="truncate text-[11px] font-semibold leading-[15px] text-[#526054] sm:text-xs sm:leading-[17px]">
            {card.label}
          </p>
          <p
            title={card.value}
            className={`min-w-0 break-words text-[15px] font-bold leading-[19px] tracking-tight tabular-nums sm:text-[22px] sm:leading-8 lg:text-[27px] lg:leading-[37px] ${card.valueClass}`}
          >
            {card.value}
          </p>
        </div>
      ))}
    </section>
  )
}
