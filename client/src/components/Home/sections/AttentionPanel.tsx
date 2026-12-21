import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import iconArrowDark from '../../../assets/home/icon-arrow-dark.svg'
import { formatMoney } from '../../../lib/format'
import { billDayLabel, type HomePulseSnapshot } from '../../../lib/homePulse'

type Props = {
  pulse: HomePulseSnapshot
  currency: string
}

export function AttentionPanel({ pulse, currency }: Props) {
  const { t, i18n } = useTranslation()
  const bills = pulse.unpaidSoon.slice(0, 3)

  const actionLabel =
    pulse.action.kind === 'add_bill'
      ? t('home.pulse.actionAddBill')
      : t('home.pulse.actionReview')

  return (
    <section className="flex min-h-[297px] w-full flex-col gap-[17px] rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-[21px] text-left">
      <p className="text-[10px] font-bold tracking-[1.2px] text-[var(--muted)]">
        {t('home.attention.badge')}
      </p>
      <p className="text-[25px] font-bold leading-[35px] text-[var(--ink)]">
        {pulse.unpaidSoonCount === 0
          ? t('home.attention.none')
          : t('home.attention.billsDue', { count: pulse.unpaidSoonCount })}
      </p>

      {bills.length > 0 ? (
        <ul className="flex flex-col">
          {bills.map((bill, index) => (
            <li
              key={bill.id}
              className={index > 0 ? 'border-t border-[var(--line)] pt-[17px] mt-[17px]' : ''}
            >
              <div className="flex items-center gap-2.5">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[14px] font-semibold leading-[19px] text-[var(--ink)]">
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
                <p className="shrink-0 text-[14px] font-bold leading-[19px] text-[var(--ink)]">
                  {formatMoney(bill.amountCents, currency)}
                </p>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-[13px] leading-[18px] text-[var(--muted)]">
          {t('home.attention.emptyHint')}
        </p>
      )}

      <Link
        to={pulse.action.href}
        className="mt-auto inline-flex w-fit items-center justify-center gap-[7px] rounded-[10px] bg-[var(--brand)] px-[13px] py-[11px] text-[13px] font-semibold leading-[18px] text-[var(--ink)]"
      >
        <img
          src={iconArrowDark}
          alt=""
          width={15}
          height={15}
          className="size-[15px] shrink-0"
        />
        {actionLabel}
      </Link>
    </section>
  )
}
