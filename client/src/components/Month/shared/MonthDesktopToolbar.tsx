import { UserButton } from '@clerk/react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { HomeCurrencyChip } from '../../Home/shared/HomeCurrencyChip'

type Props = {
  currency: string
  year: number
  month: number
  label: string
}

export function MonthDesktopToolbar({
  currency,
  year,
  month,
  label,
}: Props) {
  const { t } = useTranslation()

  return (
    <div className="hidden items-center gap-2.5 lg:flex">
      <p className="min-w-0 flex-1 text-[13px] font-medium leading-[18px] text-[var(--muted)]">
        <Link to="/months" className="hover:underline">
          {t('home.sidebar.months')}
        </Link>
        {'  /  '}
        {label}
      </p>
      <HomeCurrencyChip currency={currency} year={year} month={month} />
      <UserButton />
    </div>
  )
}
