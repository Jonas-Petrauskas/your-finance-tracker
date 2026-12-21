import { useTranslation } from 'react-i18next'
import type { MonthlySummary } from '../../../lib/types'
import { OverviewCashflow } from './OverviewCashflow'
import { OverviewSpendCompare } from './OverviewSpendCompare'
import { OverviewWealthShortcut } from './OverviewWealthShortcut'

type Props = {
  year: number
  month: number
  label: string
  summary: MonthlySummary
  currency: string
  netWorthCents: number
  onOpenWealth: () => void
}

export function OverviewTab({
  year,
  month,
  label,
  summary,
  currency,
  netWorthCents,
  onOpenWealth,
}: Props) {
  const { i18n } = useTranslation()
  const shortLabel =
    label.split(' ')[0] ??
    new Date(year, month - 1, 1).toLocaleDateString(i18n.language, {
      month: 'long',
    })

  return (
    <div className="flex flex-col gap-[14px] lg:gap-[18px]">
      <OverviewCashflow summary={summary} currency={currency} />
      <OverviewSpendCompare
        year={year}
        month={month}
        summary={summary}
        currency={currency}
        currentShortLabel={shortLabel}
      />
      <OverviewWealthShortcut
        netWorthCents={netWorthCents}
        currency={currency}
        onOpenWealth={onOpenWealth}
      />
    </div>
  )
}
