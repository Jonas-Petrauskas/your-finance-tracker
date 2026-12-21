import { UserButton } from '@clerk/react'
import { useTranslation } from 'react-i18next'
import { HomeCurrencyChip } from './HomeCurrencyChip'

type Props = {
  currency: string
  onAdd?: () => void
}

export function HomeDesktopToolbar({ currency, onAdd }: Props) {
  const { t } = useTranslation()

  return (
    <div className="hidden items-center gap-2.5 lg:flex">
      <p className="min-w-0 flex-1 text-[13px] font-medium leading-[18px] text-[var(--muted)]">
        {t('home.personalWorkspace')}
      </p>
      {onAdd ? (
        <button
          type="button"
          onClick={onAdd}
          className="rounded-[12px] bg-[var(--brand)] px-[13px] py-[11px] text-[13px] font-bold text-[var(--on-accent)]"
        >
          {t('home.add')}
        </button>
      ) : null}
      <HomeCurrencyChip currency={currency} />
      <UserButton />
    </div>
  )
}
