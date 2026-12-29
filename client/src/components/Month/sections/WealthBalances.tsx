import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useSetBankBalance } from '../../../hooks/useSetBankBalance'
import { balanceToCents, centsToInput, formatMoney } from '../../../lib/format'
import { computeNetWorthCents } from '../../../lib/wealth'

type Props = {
  monthId: string
  year: number
  month: number
  currency: string
  bankBalanceCents: number
  savingsCents: number
}

export function WealthBalances({
  monthId,
  year,
  month,
  currency,
  bankBalanceCents,
  savingsCents,
}: Props) {
  const { t } = useTranslation()
  const { loading, save } = useSetBankBalance(year, month)
  const [editing, setEditing] = useState(false)
  const [cashValue, setCashValue] = useState(centsToInput(bankBalanceCents))
  const [savingsValue, setSavingsValue] = useState(centsToInput(savingsCents))
  const [error, setError] = useState<string | null>(null)

  const netWorthCents = computeNetWorthCents(bankBalanceCents, savingsCents)

  function resetForm() {
    setEditing(false)
    setError(null)
    setCashValue(centsToInput(bankBalanceCents))
    setSavingsValue(centsToInput(savingsCents))
  }

  return (
    <section className="flex min-w-0 flex-1 flex-col gap-3 rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-[17px]">
      <div className="flex flex-col gap-[5px]">
        <h2 className="text-[22px] font-bold leading-[30px] text-[var(--ink)]">
          {t('month.wealth.balancesTitle')}
        </h2>
        <p className="text-[13px] leading-[18px] text-[var(--muted)]">
          {t('month.wealth.balancesHint')}
        </p>
      </div>

      {editing ? (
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
            void save(monthId, cashCents, nextSavingsCents).then(() =>
              setEditing(false),
            )
          }}
        >
          <label className="flex flex-col gap-1 text-sm">
            <span className="font-semibold text-[var(--ink)]">
              {t('month.wealth.cashAvailable')}
            </span>
            <input
              className="rounded-[9px] border border-[var(--line)] bg-[var(--panel-raised)] px-3 py-[11px] text-[15px] font-medium leading-[21px] text-[var(--ink)] outline-none focus:border-[var(--brand)]"
              inputMode="decimal"
              value={cashValue}
              onChange={(event) => setCashValue(event.target.value)}
              aria-label={t('month.settings.cashSavingsAria')}
            />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            <span className="font-semibold text-[var(--ink)]">
              {t('month.wealth.savings')}
            </span>
            <input
              className="rounded-[9px] border border-[var(--line)] bg-[var(--panel-raised)] px-3 py-[11px] text-[15px] font-medium leading-[21px] text-[var(--ink)] outline-none focus:border-[var(--brand)]"
              inputMode="decimal"
              value={savingsValue}
              onChange={(event) => setSavingsValue(event.target.value)}
              aria-label={t('month.settings.savingsAria')}
            />
          </label>
          {error ? (
            <p className="text-sm text-[var(--expense)]">{error}</p>
          ) : null}
          <div className="flex flex-wrap gap-2">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center rounded-[10px] bg-[var(--brand)] px-[13px] py-[11px] text-[13px] font-semibold leading-[18px] text-[var(--on-accent)] disabled:opacity-50"
            >
              {t('common.save')}
            </button>
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex items-center justify-center rounded-[10px] border border-[var(--line)] bg-[var(--panel)] px-[13px] py-[11px] text-[13px] font-semibold leading-[18px] text-[var(--ink)]"
            >
              {t('common.cancel')}
            </button>
          </div>
        </form>
      ) : (
        <>
          <div className="flex items-center gap-2.5">
            <div className="flex min-w-0 flex-1 flex-col gap-[3px]">
              <p className="text-sm font-semibold leading-[19px] text-[var(--ink)]">
                {t('month.wealth.cashAvailable')}
              </p>
              <p className="text-xs leading-[17px] text-[var(--muted)]">
                {t('month.wealth.manuallyEntered')}
              </p>
            </div>
            <p className="shrink-0 text-sm font-bold leading-[19px] tabular-nums text-[var(--ink)]">
              {formatMoney(bankBalanceCents, currency)}
            </p>
          </div>

          <div className="h-px w-full bg-[var(--line)]" />

          <div className="flex items-center gap-2.5">
            <div className="flex min-w-0 flex-1 flex-col gap-[3px]">
              <p className="text-sm font-semibold leading-[19px] text-[var(--ink)]">
                {t('month.wealth.savings')}
              </p>
              <p className="text-xs leading-[17px] text-[var(--muted)]">
                {t('month.wealth.manuallyEntered')}
              </p>
            </div>
            <p className="shrink-0 text-sm font-bold leading-[19px] tabular-nums text-[var(--ink)]">
              {formatMoney(savingsCents, currency)}
            </p>
          </div>

          <div className="h-px w-full bg-[var(--line)]" />

          <div className="flex items-center gap-2.5">
            <div className="flex min-w-0 flex-1 flex-col gap-[3px]">
              <p className="text-sm font-semibold leading-[19px] text-[var(--ink)]">
                {t('month.wealth.cashPlusSavings')}
              </p>
              <p className="text-xs leading-[17px] text-[var(--muted)]">
                {t('month.wealth.availableNetWorth')}
              </p>
            </div>
            <p className="shrink-0 text-sm font-bold leading-[19px] tabular-nums text-[var(--ink)]">
              {formatMoney(netWorthCents, currency)}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setCashValue(centsToInput(bankBalanceCents))
              setSavingsValue(centsToInput(savingsCents))
              setError(null)
              setEditing(true)
            }}
            className="inline-flex w-fit items-center justify-center rounded-[10px] bg-[var(--brand)] px-[13px] py-[11px] text-[13px] font-semibold leading-[18px] text-[var(--on-accent)]"
          >
            {t('month.wealth.updateBalances')}
          </button>
        </>
      )}
    </section>
  )
}
