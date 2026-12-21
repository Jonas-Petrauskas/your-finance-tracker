import { useTranslation } from 'react-i18next'
import { formatMoney } from '../../../lib/format'

type Props = {
  availableCents: number
  currency: string
}

export function GoalsAvailableCash({ availableCents, currency }: Props) {
  const { t } = useTranslation()

  return (
    <section className="flex w-full flex-col gap-[5px] rounded-2xl border border-[var(--line)] bg-[var(--panel-raised)] p-4">
      <p className="text-[13px] font-semibold leading-[18px] text-[var(--muted)]">
        {t('month.goals.availableLabel')}
      </p>
      <p className="text-[36px] font-bold leading-10 tracking-[-1.4px] text-[var(--ink)]">
        {formatMoney(availableCents, currency)}
      </p>
      <p className="text-[13px] leading-[18px] text-[var(--muted)]">
        {t('month.goals.availableHint')}
      </p>
    </section>
  )
}
