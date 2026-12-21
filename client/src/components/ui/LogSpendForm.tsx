import { useId, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { amountToCents } from '../../lib/format'
import type { TransactionInput } from '../../lib/types'

type Props = {
  currency: string
  year: number
  month: number
  onSubmit: (input: TransactionInput) => Promise<boolean | void>
  onCancel?: () => void
  submitting?: boolean
}

const fieldClass =
  'w-full rounded-[9px] border border-[var(--line)] bg-[var(--panel-raised)] px-3 py-[11px] text-[15px] font-medium leading-[21px] text-[var(--ink)] outline-none placeholder:text-[var(--muted)]/60 focus:border-[var(--brand)]'

export function LogSpendForm({
  currency,
  year,
  month,
  onSubmit,
  onCancel,
  submitting,
}: Props) {
  const { t, i18n } = useTranslation()
  const titleId = useId()
  const [name, setName] = useState('')
  const [amount, setAmount] = useState('')
  const [error, setError] = useState<string | null>(null)

  const currencySymbol = useMemo(() => {
    try {
      const parts = new Intl.NumberFormat(i18n.language, {
        style: 'currency',
        currency,
      }).formatToParts(0)
      return parts.find((part) => part.type === 'currency')?.value ?? ''
    } catch {
      return ''
    }
  }, [currency, i18n.language])

  const today = new Date()
  const occurredOn =
    today.getFullYear() === year && today.getMonth() + 1 === month
      ? today.getDate()
      : 1

  return (
    <form
      className="flex flex-col gap-[17px] p-[18px] lg:p-8"
      aria-labelledby={titleId}
      onSubmit={(event) => {
        event.preventDefault()
        const amountCents = amountToCents(amount)
        if (amountCents === null) {
          setError(t('errors.validation.positiveAmount'))
          return
        }
        setError(null)
        const trimmed = name.trim()
        void onSubmit({
          kind: 'EXPENSE',
          name: trimmed || t('month.itemForm.logSpendDefaultName'),
          amountCents,
          category: 'OTHER',
          occurredOn,
          notes: null,
        }).then((ok) => {
          if (ok === false) return
          setName('')
          setAmount('')
        })
      }}
    >
      <div className="flex flex-col gap-1.5">
        <p className="text-[10px] font-bold leading-[14px] tracking-[1.2px] text-[var(--muted)]">
          {t('month.itemForm.logSpendEyebrow')}
        </p>
        <h2
          id={titleId}
          className="text-[28px] font-bold leading-[32px] tracking-[-1.2px] text-[var(--ink)] lg:text-[35px] lg:leading-[38px]"
        >
          {t('month.itemForm.logSpendTitle')}
        </h2>
        <p className="text-sm leading-5 text-[var(--muted)]">
          {t('month.itemForm.logSpendSubtitle')}
        </p>
      </div>

      <label className="flex flex-col gap-[5px]">
        <span className="text-[13px] font-bold leading-[19px] text-[var(--ink)]">
          {t('common.fields.amount')}
        </span>
        <div className="relative">
          {currencySymbol ? (
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[15px] font-medium leading-[21px] text-[var(--ink)]">
              {currencySymbol}
            </span>
          ) : null}
          <input
            className={`${fieldClass} ${currencySymbol ? 'pl-7' : ''}`}
            inputMode="decimal"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            placeholder={t('month.itemForm.amountPlaceholder')}
            required
            autoFocus
          />
        </div>
      </label>

      <label className="flex flex-col gap-[5px]">
        <span className="text-[13px] font-bold leading-[19px] text-[var(--ink)]">
          {t('month.itemForm.logSpendWhatLabel')}
        </span>
        <input
          className={fieldClass}
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder={t('month.itemForm.logSpendNamePlaceholder')}
        />
      </label>

      {error ? <p className="text-sm text-[var(--expense)]">{error}</p> : null}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center rounded-[10px] bg-[var(--brand)] px-[14px] py-[11px] text-[13px] font-bold leading-[19px] text-[var(--on-accent)] disabled:opacity-50"
      >
        {t('month.itemForm.logSpendSubmit')}
      </button>

      {onCancel ? (
        <button
          type="button"
          onClick={onCancel}
          className="inline-flex w-full items-center justify-center rounded-[10px] border border-[var(--line)] bg-[var(--panel)] px-[14px] py-[11px] text-[13px] font-bold leading-[19px] text-[var(--ink)]"
        >
          {t('common.cancel')}
        </button>
      ) : null}
    </form>
  )
}
