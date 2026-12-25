import { useTranslation } from 'react-i18next'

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
      <svg
        viewBox="0 0 15 15"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        className="size-[15px] shrink-0"
        aria-hidden="true"
      >
        <path d="M7.5 3.1v8.8M3.1 7.5h8.8" />
      </svg>
      {creating
        ? t('home.addingNextMonth')
        : t('home.addMonth', { month: monthName })}
    </button>
  )
}
