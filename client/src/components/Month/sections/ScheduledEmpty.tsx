import { useTranslation } from 'react-i18next'
import { ScheduledAddButton } from './ScheduledAddButton'

type Props = {
  onOpenAdd: () => void
}

export function ScheduledEmpty({ onOpenAdd }: Props) {
  const { t } = useTranslation()

  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-2xl border border-dashed border-[var(--line)] bg-[var(--panel)] px-4 py-8 text-center text-[var(--muted)]">
        {t('month.scheduled.empty')}
      </div>
      <div className="sticky bottom-[calc(80px+env(safe-area-inset-bottom,0px))] z-30 md:static">
        <ScheduledAddButton onOpenAdd={onOpenAdd} />
      </div>
    </div>
  )
}
