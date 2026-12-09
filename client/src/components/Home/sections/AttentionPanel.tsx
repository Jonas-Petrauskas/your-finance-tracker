import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { formatMoney } from '../../../lib/format'
import { billDayLabel, type HomePulseSnapshot } from '../../../lib/homePulse'

type Props = {
  pulse: HomePulseSnapshot
  currency: string
}

export function AttentionPanel({ pulse, currency }: Props) {
  const { t, i18n } = useTranslation()
  const bills = pulse.unpaidSoon.slice(0, 3)
  const nextBill = bills[0]

  const actionLabel =
    pulse.action.kind === 'add_bill'
      ? t('home.pulse.actionAddBill')
      : nextBill
        ? t('home.pulse.actionPayDue', {
            name: nextBill.name,
            amount: formatMoney(nextBill.amountCents, currency),
          })
        : t('home.pulse.actionReview')

  return (
    <section className="flex min-h-[297px] w-full flex-col gap-4 rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-[21px] text-left text-[var(--ink)]">
      <p className="text-[10px] font-bold tracking-[0.12em] text-[var(--muted)]">
        {t('home.attention.badge')}
      </p>
      <p className="text-[25px] font-bold leading-[35px]">
        {pulse.unpaidSoonCount === 0
          ? t('home.attention.none')
          : t('home.attention.billsDue', { count: pulse.unpaidSoonCount })}
      </p>

      {bills.length > 0 ? (
        <ul className="flex flex-col">
          {bills.map((bill, index) => {
            const isDue = index === 0
            return (
              <li
                key={bill.id}
                className={
                  index > 0
                    ? 'mt-4 border-t border-[var(--line)] pt-4'
                    : ''
                }
              >
                <div className="flex items-center gap-2.5">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[14px] font-semibold leading-[19px]">
                      {bill.name}
                    </p>
                    <p className="text-[12px] leading-[17px] text-[var(--muted)]">
                      {billDayLabel(
                        pulse.year,
                        pulse.month,
                        bill.billingDay,
                        i18n.language,
                      )}
                    </p>
                  </div>
                  <p
                    className={`shrink-0 text-[14px] font-bold leading-[19px] ${
                      isDue ? 'text-[var(--brand-accent)]' : ''
                    }`}
                  >
                    {formatMoney(bill.amountCents, currency)}
                  </p>
                </div>
              </li>
            )
          })}
        </ul>
      ) : (
        <p className="text-[13px] leading-[18px] text-[var(--muted)]">
          {t('home.attention.emptyHint')}
        </p>
      )}

      <Link
        to={pulse.action.href}
        className="mt-auto inline-flex w-fit flex-col gap-1 rounded-[12px] bg-[var(--brand)] px-4 py-3 text-left"
      >
        {nextBill ? (
          <span className="text-[10px] font-bold tracking-[0.12em] text-[var(--brand-accent)]">
            {t('home.pulse.dueBadge')}
          </span>
        ) : null}
        <span className="text-[13px] font-semibold leading-[18px] text-[var(--glass-hi)]">
          {actionLabel}
        </span>
      </Link>
    </section>
  )
}
