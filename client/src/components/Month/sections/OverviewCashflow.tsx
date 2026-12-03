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
          className={`flex min-w-0 flex-1 flex-col gap-1.5 rounded-2xl border border-[#dbdfd3] p-4 ${card.className}`}
        >
          <p className="text-xs font-semibold leading-[17px] text-[#526054]">
            {card.label}
          </p>
          <p
            className={`text-[22px] font-bold leading-8 sm:text-[27px] sm:leading-[37px] ${card.valueClass}`}
          >
            {card.value}
          </p>
        </div>
      ))}
    </section>
  )
}
