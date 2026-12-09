import { UserButton } from '@clerk/react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import iconBack from '../../../assets/home/icon-back.svg'
import { BrandMark } from '../../Home/shared/BrandMark'
import { HomeCurrencyChip } from '../../Home/shared/HomeCurrencyChip'

type Props = {
  currency: string
  year?: number
  month?: number
}

export function MonthMobileHeader({ currency, year, month }: Props) {
  const { t } = useTranslation()

  return (
    <header className="flex items-center gap-2.5 bg-[var(--panel)] px-5 py-[15px] lg:hidden">
      <div className="flex min-w-0 flex-1 items-center gap-2">
        <Link
          to="/months"
          className="flex shrink-0 items-center rounded-[9px] bg-[var(--brand-soft)] p-2"
          aria-label={t('common.backToHome')}
        >
          <img
            src={iconBack}
            alt=""
            width={17}
            height={17}
            className="size-[17px]"
          />
        </Link>
        <BrandMark />
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <HomeCurrencyChip currency={currency} year={year} month={month} />
        <UserButton />
      </div>
    </header>
  )
}
