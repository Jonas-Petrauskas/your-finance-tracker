import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'

type Props = {
  monthName: string
  addButton: ReactNode
}

/** Shown when a month has begun on the calendar but was not added yet. */
export function HomeMonthStart({ monthName, addButton }: Props) {
  const { t } = useTranslation()

  return (
    <section className="flex flex-col gap-4 rounded-[18px] border border-[var(--brand)] bg-[var(--panel)] px-5 py-[18px] md:flex-row md:items-center md:justify-between">
      <div className="min-w-0">
        <h2 className="display text-[20px] font-bold leading-7 text-[var(--ink)]">
          {t('home.monthStart.title', { month: monthName })}
        </h2>
        <p className="text-[15px] leading-[22px] text-[var(--muted)]">
          {t('home.monthStart.body')}
        </p>
      </div>
      {addButton}
    </section>
  )
}
