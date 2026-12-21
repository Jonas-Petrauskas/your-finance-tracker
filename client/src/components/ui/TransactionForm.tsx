import { useCallback, useEffect, useId, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { amountToCents, centsToInput } from '../../lib/format'
import { daysInMonth } from '../../lib/runway'
import {
  categoriesForTransactionKind,
  categoryLabel,
  defaultCategoryForTransactionKind,
  type Category,
  type Transaction,
  type TransactionInput,
  type TransactionKind,
} from '../../lib/types'
import { ConfirmDialog } from './ConfirmDialog'
import { SelectMenu, type SelectOption } from './SelectMenu'

type Props = {
  initial?: Transaction | null
  year: number
  month: number
  monthLabel: string
  currency: string
  onSubmit: (input: TransactionInput) => Promise<void>
  onCancel?: () => void
  onBindClose?: (requestClose: () => void) => void
  submitting?: boolean
}

const fieldClass =
  'w-full rounded-[9px] border border-[var(--line)] bg-[var(--panel-raised)] px-3 py-[11px] text-[15px] font-medium leading-[21px] text-[var(--ink)] outline-none placeholder:text-[var(--muted)] focus:border-[var(--brand)]'

function defaultOccurredOn(year: number, month: number) {
  const today = new Date()
  if (today.getFullYear() === year && today.getMonth() + 1 === month) {
    return today.getDate()
  }
  return 1
}

export function TransactionForm({
  initial,
  year,
  month,
  monthLabel,
  currency,
  onSubmit,
  onCancel,
  onBindClose,
  submitting,
}: Props) {
  const { t, i18n } = useTranslation()
  const titleId = useId()
  const isEdit = initial != null
  const [kind, setKind] = useState<TransactionKind>(initial?.kind ?? 'EXPENSE')
  const [name, setName] = useState(initial?.name ?? '')
  const [amount, setAmount] = useState(
    initial ? centsToInput(initial.amountCents) : '',
  )
  const [category, setCategory] = useState<Category>(
    initial?.category ?? 'FOOD',
  )
  const [occurredOn, setOccurredOn] = useState(
    initial?.occurredOn ?? defaultOccurredOn(year, month),
  )
  const [error, setError] = useState<string | null>(null)
  const [askDiscard, setAskDiscard] = useState(false)

  useEffect(() => {
    setKind(initial?.kind ?? 'EXPENSE')
    setName(initial?.name ?? '')
    setAmount(initial ? centsToInput(initial.amountCents) : '')
    setCategory(initial?.category ?? 'FOOD')
    setOccurredOn(initial?.occurredOn ?? defaultOccurredOn(year, month))
    setError(null)
    setAskDiscard(false)
  }, [initial, year, month])

  const dirty =
    !isEdit &&
    (amount.trim() !== '' ||
      name.trim() !== '' ||
      kind !== 'EXPENSE' ||
      category !== 'FOOD' ||
      occurredOn !== defaultOccurredOn(year, month))

  const requestClose = useCallback(() => {
    if (dirty) {
      setAskDiscard(true)
      return
    }
    onCancel?.()
  }, [dirty, onCancel])

  useEffect(() => {
    onBindClose?.(requestClose)
  }, [onBindClose, requestClose])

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

  const kindOptions: Array<{ id: TransactionKind; label: string }> = [
    { id: 'EXPENSE', label: t('month.transactions.kindExpense') },
    { id: 'INCOME', label: t('month.transactions.kindIncome') },
    { id: 'TRANSFER', label: t('month.transactions.kindTransfer') },
  ]

  const categoryOptions = useMemo((): SelectOption<Category>[] => {
    if (kind === 'TRANSFER') return []
    return categoriesForTransactionKind(kind).map((key) => ({
      value: key,
      label: categoryLabel(key),
    }))
  }, [kind])

  const lastDay = daysInMonth(year, month)

  function chooseKind(next: TransactionKind) {
    setKind(next)
    setCategory(defaultCategoryForTransactionKind(next))
  }

  return (
    <>
      <form
        className="flex flex-col gap-[17px] p-[18px] lg:p-8"
        aria-labelledby={titleId}
        onSubmit={(event) => {
          event.preventDefault()
          const amountCents = amountToCents(amount)
          if (!name.trim()) {
            setError(t('errors.validation.nameRequired'))
            return
          }
          if (amountCents === null) {
            setError(t('errors.validation.positiveAmount'))
            return
          }
          if (kind !== 'TRANSFER' && !category) {
            setError(t('errors.validation.categoryRequired'))
            return
          }
          if (
            !Number.isInteger(occurredOn) ||
            occurredOn < 1 ||
            occurredOn > lastDay
          ) {
            setError(t('errors.validation.occurredOnRange', { lastDay }))
            return
          }
          setError(null)
          void onSubmit({
            kind,
            name: name.trim(),
            amountCents,
            category: kind === 'TRANSFER' ? 'OTHER' : category,
            occurredOn,
            notes: initial?.notes ?? null,
          }).then(() => {
            if (!initial) {
              setName('')
              setAmount('')
              setKind('EXPENSE')
              setCategory('FOOD')
              setOccurredOn(defaultOccurredOn(year, month))
            }
          })
        }}
      >
        <div className="flex flex-col gap-1.5">
          <p className="text-[13px] leading-5 text-[var(--muted)]">
            {monthLabel}
          </p>
          <h2
            id={titleId}
            className="text-[28px] font-bold leading-[32px] tracking-[-1.2px] text-[var(--ink)]"
          >
            {isEdit
              ? t('month.transactions.editTitle')
              : t('month.transactions.addTitle')}
          </h2>
          <p className="text-sm leading-5 text-[var(--muted)]">
            {kind === 'TRANSFER'
              ? t('month.transactions.transferHint')
              : t('month.transactions.addSubtitle')}
          </p>
        </div>

        {!isEdit ? (
          <div className="flex gap-1.5">
            {kindOptions.map((option) => {
              const selected = kind === option.id
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => chooseKind(option.id)}
                  className={
                    selected
                      ? 'flex-1 rounded-[10px] bg-[var(--panel-raised)] px-2 py-2 text-[13px] font-bold text-[var(--brand)]'
                      : 'flex-1 rounded-[10px] border border-[var(--line)] px-2 py-2 text-[13px] font-semibold text-[var(--muted)]'
                  }
                >
                  {option.label}
                </button>
              )
            })}
          </div>
        ) : null}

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
            {t('common.fields.name')}
          </span>
          <input
            className={fieldClass}
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder={
              kind === 'TRANSFER'
                ? t('month.transactions.transferNamePlaceholder')
                : kind === 'INCOME'
                  ? t('month.transactions.incomeNamePlaceholder')
                  : t('month.transactions.expenseNamePlaceholder')
            }
            required
          />
        </label>

        <label className="flex flex-col gap-[5px]">
          <span className="text-[13px] font-bold leading-[19px] text-[var(--ink)]">
            {t('month.transactions.dayLabel')}
          </span>
          <input
            className={fieldClass}
            inputMode="numeric"
            value={String(occurredOn)}
            onChange={(event) => setOccurredOn(Number(event.target.value))}
          />
        </label>

        {kind !== 'TRANSFER' ? (
          <SelectMenu
            label={t('common.fields.category')}
            value={category}
            options={categoryOptions}
            onChange={(next) => setCategory(next)}
          />
        ) : null}

        {error ? (
          <p className="text-sm text-[var(--expense)]">{error}</p>
        ) : null}

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full items-center justify-center rounded-[10px] bg-[var(--brand)] px-[14px] py-[11px] text-[13px] font-bold leading-[19px] text-[var(--on-accent)] disabled:opacity-50"
        >
          {isEdit ? t('common.saveChanges') : t('month.transactions.submitAdd')}
        </button>

        {onCancel ? (
          <button
            type="button"
            onClick={requestClose}
            className="inline-flex w-full items-center justify-center rounded-[10px] border border-[var(--line)] bg-[var(--panel)] px-[14px] py-[11px] text-[13px] font-bold leading-[19px] text-[var(--ink)]"
          >
            {t('common.cancel')}
          </button>
        ) : null}
      </form>

      <ConfirmDialog
        open={askDiscard}
        title={t('common.unsavedTitle')}
        message={t('common.unsavedBody')}
        confirmLabel={t('common.discard')}
        cancelLabel={t('common.stay')}
        onCancel={() => setAskDiscard(false)}
        onConfirm={() => {
          setAskDiscard(false)
          onCancel?.()
        }}
      />
    </>
  )
}
