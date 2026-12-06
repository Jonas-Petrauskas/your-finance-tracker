import { useEffect, useState } from 'react'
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

  useEffect(() => {
    setCashValue(centsToInput(bankBalanceCents))
    setSavingsValue(centsToInput(savingsCents))
  }, [bankBalanceCents, savingsCents])

  const netWorthCents = computeNetWorthCents(bankBalanceCents, savingsCents)

  function resetForm() {
    setEditing(false)
    setError(null)
    setCashValue(centsToInput(bankBalanceCents))
    setSavingsValue(centsToInput(savingsCents))
  }

  return (
    <section className="flex min-w-0 flex-1 flex-col gap-3 rounded-2xl border border-[#dbdfd3] bg-white p-[17px]">
      <div className="flex flex-col gap-[5px]">
        <h2 className="text-[22px] font-bold leading-[30px] text-[#202a20]">
          {t('month.wealth.balancesTitle')}
        </h2>
        <p className="text-[13px] leading-[18px] text-[#526054]">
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
            <span className="font-semibold text-[#202a20]">
              {t('month.wealth.cashAvailable')}
            </span>
            <input
              className="rounded-[9px] border border-[#dbdfd3] bg-[#f7f6ef] px-3 py-[11px] text-[15px] font-medium leading-[21px] text-[#202a20] outline-none focus:border-[#233b2b]"
              inputMode="decimal"
              value={cashValue}
              onChange={(event) => setCashValue(event.target.value)}
              aria-label={t('month.settings.cashSavingsAria')}
            />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            <span className="font-semibold text-[#202a20]">
              {t('month.wealth.savings')}
            </span>
            <input
              className="rounded-[9px] border border-[#dbdfd3] bg-[#f7f6ef] px-3 py-[11px] text-[15px] font-medium leading-[21px] text-[#202a20] outline-none focus:border-[#233b2b]"
              inputMode="decimal"
              value={savingsValue}
              onChange={(event) => setSavingsValue(event.target.value)}
              aria-label={t('month.settings.savingsAria')}
            />
          </label>
          {error ? (
            <p className="text-sm text-[#d6453a]">{error}</p>
          ) : null}
          <div className="flex flex-wrap gap-2">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center rounded-[10px] bg-[#ddf29b] px-[13px] py-[11px] text-[13px] font-semibold leading-[18px] text-[#202a20] disabled:opacity-50"
            >
              {t('common.save')}
            </button>
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex items-center justify-center rounded-[10px] border border-[#dbdfd3] bg-white px-[13px] py-[11px] text-[13px] font-semibold leading-[18px] text-[#202a20]"
            >
              {t('common.cancel')}
            </button>
          </div>
        </form>
      ) : (
        <>
          <div className="flex items-center gap-2.5">
            <div className="flex min-w-0 flex-1 flex-col gap-[3px]">
              <p className="text-sm font-semibold leading-[19px] text-[#202a20]">
                {t('month.wealth.cashAvailable')}
              </p>
              <p className="text-xs leading-[17px] text-[#526054]">
                {t('month.wealth.manuallyEntered')}
              </p>
            </div>
            <p className="shrink-0 text-sm font-bold leading-[19px] tabular-nums text-[#202a20]">
              {formatMoney(bankBalanceCents, currency)}
            </p>
          </div>

          <div className="h-px w-full bg-[#dbdfd3]" />

          <div className="flex items-center gap-2.5">
            <div className="flex min-w-0 flex-1 flex-col gap-[3px]">
              <p className="text-sm font-semibold leading-[19px] text-[#202a20]">
                {t('month.wealth.savings')}
              </p>
              <p className="text-xs leading-[17px] text-[#526054]">
                {t('month.wealth.manuallyEntered')}
              </p>
            </div>
            <p className="shrink-0 text-sm font-bold leading-[19px] tabular-nums text-[#202a20]">
              {formatMoney(savingsCents, currency)}
            </p>
          </div>

          <div className="h-px w-full bg-[#dbdfd3]" />

          <div className="flex items-center gap-2.5">
            <div className="flex min-w-0 flex-1 flex-col gap-[3px]">
              <p className="text-sm font-semibold leading-[19px] text-[#202a20]">
                {t('month.wealth.cashPlusSavings')}
              </p>
              <p className="text-xs leading-[17px] text-[#526054]">
                {t('month.wealth.availableNetWorth')}
              </p>
            </div>
            <p className="shrink-0 text-sm font-bold leading-[19px] tabular-nums text-[#202a20]">
              {formatMoney(netWorthCents, currency)}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setEditing(true)}
            className="inline-flex w-fit items-center justify-center rounded-[10px] bg-[#ddf29b] px-[13px] py-[11px] text-[13px] font-semibold leading-[18px] text-[#202a20]"
          >
            {t('month.wealth.updateBalances')}
          </button>
        </>
      )}
    </section>
  )
}
