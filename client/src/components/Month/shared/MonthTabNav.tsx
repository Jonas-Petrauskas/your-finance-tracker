import { useTranslation } from 'react-i18next'
import type { MonthTab } from '../../../hooks/useItemFormState'

const TAB_IDS: MonthTab[] = ['overview', 'plan', 'bills', 'wealth', 'goals']

type Props = {
  tab: MonthTab
  onChange: (tab: MonthTab) => void
}

export function MonthTabNav({ tab, onChange }: Props) {
  const { t } = useTranslation()

  return (
    <nav className="lg:hidden" aria-label={t('month.tabs.ariaLabel')}>
      <div
        role="tablist"
        className="flex gap-0.5 rounded-[11px] bg-[var(--bank-soft)] p-[3px]"
      >
        {TAB_IDS.map((id) => {
          const selected = tab === id
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={selected}
              id={`month-tab-${id}`}
              onClick={() => onChange(id)}
              className={
                selected
                  ? 'flex min-w-0 flex-1 items-center justify-center rounded-lg bg-[var(--brand)] py-2.5 text-[11px] font-bold leading-[15px] text-[var(--panel)]'
                  : 'flex min-w-0 flex-1 items-center justify-center py-2.5 text-[11px] font-semibold leading-[15px] text-[var(--muted)]'
              }
            >
              {t(`month.tabs.${id}`)}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
