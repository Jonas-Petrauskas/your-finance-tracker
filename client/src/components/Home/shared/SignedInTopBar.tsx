import { useTranslation } from 'react-i18next'
import { BrandMark } from './BrandMark'

type Props = {
  onAdd?: () => void
}

export function SignedInTopBar({ onAdd }: Props) {
  const { t } = useTranslation()

  return (
    <header className="flex items-center gap-2.5 border-b border-[var(--line)] bg-[var(--panel)] px-5 py-[15px] lg:border-0 lg:bg-transparent lg:px-9 lg:pt-7 lg:pb-0">
      <div className="min-w-0 flex-1 lg:hidden">
        <BrandMark showLabel={false} />
      </div>
      <div className="hidden min-w-0 flex-1 lg:block" />
      {onAdd ? (
        <button
          type="button"
          onClick={onAdd}
          className="rounded-[12px] bg-[var(--brand)] px-3 py-2 text-[12px] font-bold text-[var(--on-accent)] lg:px-[13px] lg:py-[11px] lg:text-[13px]"
        >
          {t('home.add')}
        </button>
      ) : null}
    </header>
  )
}
