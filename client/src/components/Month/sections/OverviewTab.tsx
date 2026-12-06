import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { buildHomePulse } from '../../../lib/homePulse'
import type { MonthlySummary, RecurringItem } from '../../../lib/types'
import { WeekPulse } from '../../Home/sections/WeekPulse'
import { OverviewCashflow } from './OverviewCashflow'
import { OverviewSpendCompare } from './OverviewSpendCompare'
import { OverviewWealthShortcut } from './OverviewWealthShortcut'

type Props = {
  year: number
  month: number
  label: string
  summary: MonthlySummary
  items: RecurringItem[]
  currency: string
  netWorthCents: number
  onOpenWealth: () => void
  onLogSpend?: () => void
}

export function OverviewTab({
  year,
  month,
  label,
  summary,
  items,
  currency,
  netWorthCents,
  onOpenWealth,
  onLogSpend,
}: Props) {
  const { i18n } = useTranslation()
  const shortLabel =
    label.split(' ')[0] ??
    new Date(year, month - 1, 1).toLocaleDateString(i18n.language, {
      month: 'long',
    })

  const pulse = useMemo(
    () =>
      buildHomePulse({
        focus: {
          id: 'overview-focus',
          year,
          month,
          label,
          bankBalanceCents: 0,
          savingsCents: 0,
          summary,
        },
        items,
      }),
    [year, month, label, summary, items],
  )

  return (
    <div className="flex flex-col gap-[14px] lg:gap-[18px]">
      <OverviewCashflow summary={summary} currency={currency} />

      <div className="flex flex-col gap-[14px] lg:flex-row lg:gap-[18px]">
        <div className="min-w-0 flex-1">
          <WeekPulse
            pulse={pulse}
            currency={currency}
            showActions={false}
            onLogSpend={onLogSpend}
          />
        </div>
        <div className="min-w-0 flex-1">
          <OverviewSpendCompare
            year={year}
            month={month}
            summary={summary}
            currency={currency}
            currentShortLabel={shortLabel}
          />
        </div>
      </div>

      <OverviewWealthShortcut
        netWorthCents={netWorthCents}
        currency={currency}
        onOpenWealth={onOpenWealth}
      />
    </div>
  )
}
