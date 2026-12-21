import { useTranslation } from 'react-i18next'
import type { MonthTab } from '../../../lib/monthTab'

const TAB_IDS: MonthTab[] = [
  'overview',
  'scheduled',
  'transactions',
  'wealth',
  'goals',
]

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
        className="flex gap-0.5 rounded-[11px] bg-[#f0f2e9] p-[3px]"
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
                  ? 'flex min-w-0 flex-1 items-center justify-center rounded-lg bg-[#233b2b] py-2.5 text-[11px] font-bold leading-[15px] text-white'
                  : 'flex min-w-0 flex-1 items-center justify-center py-2.5 text-[11px] font-semibold leading-[15px] text-[#526054]'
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
