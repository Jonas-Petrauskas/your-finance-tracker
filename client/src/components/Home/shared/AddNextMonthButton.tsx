import { useTranslation } from 'react-i18next'
import { PlusIcon } from '../../ui/icons'

type Props = {
  /** Name of the month that will be created, e.g. "January". */
  monthName: string
  creating: boolean
  primary?: boolean
  onClick: () => void
}

export function AddNextMonthButton({
  monthName,
  creating,
  primary = false,
  onClick,
}: Props) {
  const { t } = useTranslation()

  return (
    <button
      type="button"
      disabled={creating}
      onClick={onClick}
      className={`inline-flex min-h-11 shrink-0 items-center justify-center gap-[7px] rounded-[12px] border px-4 text-[13px] leading-[18px] transition-colors duration-[160ms] disabled:opacity-50 ${
        primary
          ? 'border-[var(--brand)] bg-[var(--brand)] font-bold text-[var(--on-accent)]'
          : 'border-[var(--line)] bg-[var(--panel-raised)] font-semibold text-[var(--ink)] hover:border-[var(--brand)]'
      }`}
    >
      <PlusIcon className="size-[15px] shrink-0" strokeWidth={1.87} />
      {creating
        ? t('home.addingNextMonth')
        : t('home.addMonth', { month: monthName })}
    </button>
  )
}
