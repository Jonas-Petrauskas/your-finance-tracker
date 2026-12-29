import { useTranslation } from 'react-i18next'
import { formatMoney } from '../../../lib/format'
import { computeNetWorthCents, computeProjectedCents } from '../../../lib/wealth'

type Props = {
  currency: string
  bankBalanceCents: number
  savingsCents: number
  leftCents: number
  onOpenGoals: () => void
}

export function WealthProjectedBuffer({
  currency,
  bankBalanceCents,
  savingsCents,
  leftCents,
  onOpenGoals,
}: Props) {
  const { t } = useTranslation()
  const netWorthCents = computeNetWorthCents(bankBalanceCents, savingsCents)
  const projectedCents = computeProjectedCents({
    bankBalanceCents,
    savingsCents,
    leftCents,
  })

  return (
    <section className="flex min-w-0 flex-1 flex-col gap-2.5 rounded-2xl border border-[var(--line)] bg-[var(--panel-raised)] p-[17px]">
      <div className="flex flex-col gap-[5px]">
        <h2 className="text-[22px] font-bold leading-[30px] text-[var(--ink)]">
          {t('month.wealth.projectedTitle')}
        </h2>
        <p className="text-[13px] leading-[18px] text-[var(--muted)]">
          {t('month.wealth.projectedHint')}
        </p>
      </div>

      <p className="text-[36px] font-bold leading-10 tracking-[-1.4px] text-[var(--ink)]">
        {formatMoney(projectedCents, currency)}
      </p>

      <p className="text-[13px] leading-[18px] text-[var(--muted)]">
        {t(
          leftCents < 0
            ? 'month.wealth.projectedBreakdownNegative'
            : 'month.wealth.projectedBreakdownPositive',
          {
            cash: formatMoney(netWorthCents, currency),
            left: formatMoney(Math.abs(leftCents), currency),
          },
        )}
      </p>

      <button
        type="button"
        onClick={onOpenGoals}
        className="inline-flex w-fit items-center justify-center rounded-[10px] border border-[var(--line)] bg-[var(--panel)] px-[9px] py-[7px] text-xs font-semibold leading-[17px] text-[var(--ink)]"
      >
        {t('month.wealth.seeGoals')}
      </button>
    </section>
  )
}
