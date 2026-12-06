import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { balanceToCents, centsToInput } from '../../lib/format'

type Props = {
  bankBalanceCents: number
  savingsCents: number
  loading?: boolean
  onSave: (bankBalanceCents: number, savingsCents: number) => Promise<unknown>
}

export function BankBalanceSettingView({
  bankBalanceCents,
  savingsCents,
  loading,
  onSave,
}: Props) {
  const { t } = useTranslation()
  const [cashValue, setCashValue] = useState(centsToInput(bankBalanceCents))
  const [savingsValue, setSavingsValue] = useState(centsToInput(savingsCents))
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setCashValue(centsToInput(bankBalanceCents))
    setSavingsValue(centsToInput(savingsCents))
  }, [bankBalanceCents, savingsCents])

  return (
    <section className="surface-card p-4 text-left">
      <div className="mb-3">
        <h2 className="display text-lg font-semibold tracking-tight text-(--ink)">
          {t('month.wealth.balancesTitle')}
        </h2>
        <p className="mt-1 text-sm text-(--muted)">
          {t('month.wealth.savingsHint')}
        </p>
      </div>
      <form
        className="flex flex-col gap-3"
        onSubmit={(event) => {
          event.preventDefault()
          const cashCents = balanceToCents(cashValue)
          const nextSavingsCents = balanceToCents(savingsValue)
          if (cashCents === null || nextSavingsCents === null) {
            setError(t('errors.validation.nonNegativeBalance'))
            return
          }
          setError(null)
          void onSave(cashCents, nextSavingsCents)
        }}
      >
        <label className="flex flex-col gap-1 text-sm">
          <span className="text-(--muted)">{t('month.wealth.cashAvailable')}</span>
          <input
            className="rounded-md border border-(--line) bg-white px-3 py-2"
            inputMode="decimal"
            value={cashValue}
            onChange={(event) => setCashValue(event.target.value)}
            aria-label={t('month.settings.cashSavingsAria')}
          />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          <span className="text-(--muted)">{t('month.wealth.savings')}</span>
          <input
            className="rounded-md border border-(--line) bg-white px-3 py-2"
            inputMode="decimal"
            value={savingsValue}
            onChange={(event) => setSavingsValue(event.target.value)}
            aria-label={t('month.settings.savingsAria')}
          />
        </label>
        <button
          type="submit"
          disabled={loading}
          className="btn-primary w-fit px-4 py-2 text-sm disabled:opacity-50"
        >
          {t('common.save')}
        </button>
        {error ? <p className="text-sm text-(--expense)">{error}</p> : null}
      </form>
    </section>
  )
}
