import { useTranslation } from 'react-i18next'

export function BudgetsTab() {
  const { t } = useTranslation()

  return (
    <section className="rounded-[18px] border border-[var(--line)] bg-[var(--panel)] p-5">
      <p className="max-w-[40rem] text-[15px] leading-6 text-[var(--muted)]">
        {t('month.budgets.empty')}
      </p>
    </section>
  )
}
