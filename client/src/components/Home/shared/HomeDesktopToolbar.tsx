import { UserButton } from '@clerk/react'
import { useTranslation } from 'react-i18next'
import { HomeCurrencyChip } from './HomeCurrencyChip'

type Props = {
  currency: string
}

export function HomeDesktopToolbar({ currency }: Props) {
  const { t } = useTranslation()

  return (
    <div className="hidden items-center gap-2.5 lg:flex">
      <p className="min-w-0 flex-1 text-[13px] font-medium leading-[18px] text-[var(--muted)]">
        {t('home.personalWorkspace')}
      </p>
      <HomeCurrencyChip currency={currency} />
      <UserButton />
    </div>
  )
}
