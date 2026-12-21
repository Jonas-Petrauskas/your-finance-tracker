import { UserButton } from '@clerk/react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { BrandMark } from '../../Home/shared/BrandMark'
import { HomeCurrencyChip } from '../../Home/shared/HomeCurrencyChip'

type Props = {
  currency: string
  year?: number
  month?: number
  onAdd?: () => void
}

export function MonthMobileHeader({ currency, year, month, onAdd }: Props) {
  const { t } = useTranslation()

  return (
    <header className="flex items-center gap-2.5 border-b border-[var(--line)] bg-[var(--panel)] px-5 py-[15px] lg:hidden">
      <div className="flex min-w-0 flex-1 items-center gap-2">
        <Link
          to="/months"
          className="flex shrink-0 items-center rounded-[9px] bg-[var(--panel-raised)] px-2 py-2 text-[12px] font-semibold text-[var(--ink)]"
          aria-label={t('common.backToHome')}
        >
          {t('common.backToHome')}
        </Link>
        <BrandMark showLabel={false} />
      </div>
      <div className="flex shrink-0 items-center gap-2">
        {onAdd ? (
          <button
            type="button"
            onClick={onAdd}
            className="rounded-[12px] bg-[var(--brand)] px-3 py-2 text-[12px] font-bold text-[var(--on-accent)]"
          >
            {t('home.add')}
          </button>
        ) : null}
        <Link
          to="/settings"
          className="rounded-[12px] border border-[var(--line)] px-3 py-2 text-[12px] font-semibold text-[var(--ink)]"
        >
          {t('home.sidebar.settings')}
        </Link>
        <HomeCurrencyChip currency={currency} year={year} month={month} />
        <UserButton />
      </div>
    </header>
  )
}
