import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { PHONE_MONTH_TABS, type MonthTab } from '../../../lib/monthTab'

type Props = {
  tab: MonthTab
  onChange: (tab: MonthTab) => void
}

export function MonthTabNav({ tab, onChange }: Props) {
  const { t } = useTranslation()
  const [moreOpen, setMoreOpen] = useState(false)
  const moreActive = tab === 'wealth' || tab === 'goals'

  return (
    <nav className="lg:hidden" aria-label={t('month.tabs.ariaLabel')}>
      <div
        role="tablist"
        className="flex gap-0.5 rounded-[12px] border border-[var(--line)] bg-[var(--panel)] p-[3px]"
      >
        {PHONE_MONTH_TABS.map((id) => {
          const selected = tab === id
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={selected}
              id={`month-tab-${id}`}
              onClick={() => {
                setMoreOpen(false)
                onChange(id)
              }}
              className={
                selected
                  ? 'flex min-w-0 flex-1 items-center justify-center rounded-[10px] bg-[var(--panel-raised)] py-2.5 text-[12px] font-bold leading-[15px] text-[var(--brand)]'
                  : 'flex min-w-0 flex-1 items-center justify-center py-2.5 text-[12px] font-semibold leading-[15px] text-[var(--muted)]'
              }
            >
              {t(`month.tabs.${id}`)}
            </button>
          )
        })}
        <button
          type="button"
          aria-expanded={moreOpen}
          onClick={() => setMoreOpen((open) => !open)}
          className={
            moreActive
              ? 'flex min-w-0 flex-1 items-center justify-center rounded-[10px] bg-[var(--panel-raised)] py-2.5 text-[12px] font-bold leading-[15px] text-[var(--brand)]'
              : 'flex min-w-0 flex-1 items-center justify-center py-2.5 text-[12px] font-semibold leading-[15px] text-[var(--muted)]'
          }
        >
          {t('month.tabs.more')}
        </button>
      </div>
      {moreOpen ? (
        <div className="mt-2 flex gap-2">
          {(['wealth', 'goals'] as const).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                onChange(id)
                setMoreOpen(false)
              }}
              className="flex-1 rounded-[12px] border border-[var(--line)] bg-[var(--panel)] px-3 py-2 text-[13px] font-semibold text-[var(--ink)]"
            >
              {t(`month.tabs.${id}`)}
            </button>
          ))}
        </div>
      ) : null}
    </nav>
  )
}
