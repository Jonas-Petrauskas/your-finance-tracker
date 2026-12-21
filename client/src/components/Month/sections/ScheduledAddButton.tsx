import { useTranslation } from 'react-i18next'

type Props = {
  onOpenAdd: () => void
}

export function ScheduledAddButton({ onOpenAdd }: Props) {
  const { t } = useTranslation()

  return (
    <button
      type="button"
      onClick={onOpenAdd}
      className="inline-flex min-h-12 w-full items-center justify-center rounded-[12px] bg-[var(--brand)] px-4 text-[15px] font-bold text-[var(--on-accent)]"
    >
      {t('month.scheduled.addButton')}
    </button>
  )
}
