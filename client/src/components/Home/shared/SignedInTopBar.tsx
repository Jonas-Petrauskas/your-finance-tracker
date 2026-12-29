import { useTranslation } from 'react-i18next'
import { BrandMark } from './BrandMark'

type Props = {
  onAdd?: () => void
}

export function SignedInTopBar({ onAdd }: Props) {
  const { t } = useTranslation()

  return (
    <header className="flex items-center gap-2.5 border-b border-[var(--line)] bg-[var(--panel)] px-5 py-[15px] md:border-0 md:bg-transparent md:px-9 md:pt-7 md:pb-0">
      <div className="min-w-0 flex-1 md:hidden">
        <BrandMark showLabel={false} to="/months" />
      </div>
      <div className="hidden min-w-0 flex-1 md:block" />
      {onAdd ? (
        <button
          type="button"
          onClick={onAdd}
          className="inline-flex min-h-11 items-center rounded-[12px] bg-[var(--brand)] px-3 py-2 text-[12px] font-bold text-[var(--on-accent)] md:px-[13px] md:py-[11px] md:text-[13px]"
        >
          {t('home.add')}
        </button>
      ) : null}
    </header>
  )
}
