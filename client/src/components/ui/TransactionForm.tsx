import { useEffect, useId, useMemo, useState } from 'react'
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
import { SelectMenu, type SelectOption } from './SelectMenu'

type Props = {
  initial?: Transaction | null
  year: number
  month: number
  monthLabel: string
  currency: string
  onSubmit: (input: TransactionInput) => Promise<void>
  onCancel?: () => void
  submitting?: boolean
}

const fieldClass =
  'w-full rounded-[9px] border border-[#dbdfd3] bg-[#f7f6ef] px-3 py-[11px] text-[15px] font-medium leading-[21px] text-[#202a20] outline-none placeholder:text-[#526054]/60 focus:border-[#233b2b]'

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
  submitting,
}: Props) {
  const { t, i18n } = useTranslation()
  const titleId = useId()
  const isEdit = initial != null
  const [kind, setKind] = useState<TransactionKind | null>(
    initial?.kind ?? null,
  )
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

  useEffect(() => {
    setKind(initial?.kind ?? null)
    setName(initial?.name ?? '')
    setAmount(initial ? centsToInput(initial.amountCents) : '')
    setCategory(initial?.category ?? 'FOOD')
    setOccurredOn(initial?.occurredOn ?? defaultOccurredOn(year, month))
    setError(null)
  }, [initial, year, month])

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

  const kindOptions: Array<{ id: TransactionKind; label: string; hint: string }> =
    [
      {
        id: 'INCOME',
        label: t('month.transactions.kindIncome'),
        hint: t('month.transactions.kindIncomeHint'),
      },
      {
        id: 'EXPENSE',
        label: t('month.transactions.kindExpense'),
        hint: t('month.transactions.kindExpenseHint'),
      },
      {
        id: 'TRANSFER',
        label: t('month.transactions.kindTransfer'),
        hint: t('month.transactions.kindTransferHint'),
      },
    ]

  const categoryOptions = useMemo((): SelectOption<Category>[] => {
    if (kind == null || kind === 'TRANSFER') return []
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

  if (kind == null) {
    return (
      <div className="flex flex-col gap-[17px] p-[18px] lg:p-8">
        <div className="flex flex-col gap-1.5">
          <p className="text-[10px] font-bold leading-[14px] tracking-[1.2px] text-[#526054]">
            {monthLabel.toUpperCase()}
          </p>
          <h2
            id={titleId}
            className="text-[28px] font-bold leading-[32px] tracking-[-1.2px] text-[#202a20]"
          >
            {t('month.transactions.addTitle')}
          </h2>
          <p className="text-sm leading-5 text-[#526054]">
            {t('month.transactions.chooseKind')}
          </p>
        </div>
        <div className="flex flex-col gap-2">
          {kindOptions.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => chooseKind(option.id)}
              className="flex flex-col gap-0.5 rounded-[10px] border border-[#dbdfd3] bg-[#f7f6ef] px-3 py-3 text-left"
            >
              <span className="text-sm font-bold leading-[19px] text-[#202a20]">
                {option.label}
              </span>
              <span className="text-xs leading-[17px] text-[#526054]">
                {option.hint}
              </span>
            </button>
          ))}
        </div>
        {onCancel ? (
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex w-full items-center justify-center rounded-[10px] border border-[#dbdfd3] bg-white px-[14px] py-[11px] text-[13px] font-bold leading-[19px] text-[#202a20]"
          >
            {t('common.cancel')}
          </button>
        ) : null}
      </div>
    )
  }

  return (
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
            setKind(null)
            setCategory('FOOD')
            setOccurredOn(defaultOccurredOn(year, month))
          }
        })
      }}
    >
      <div className="flex flex-col gap-1.5">
        <p className="text-[10px] font-bold leading-[14px] tracking-[1.2px] text-[#526054]">
          {monthLabel.toUpperCase()}
        </p>
        <h2
          id={titleId}
          className="text-[28px] font-bold leading-[32px] tracking-[-1.2px] text-[#202a20]"
        >
          {isEdit
            ? t('month.transactions.editTitle')
            : t(`month.transactions.add${kind === 'INCOME' ? 'Income' : kind === 'EXPENSE' ? 'Expense' : 'Transfer'}Title`)}
        </h2>
        <p className="text-sm leading-5 text-[#526054]">
          {kind === 'TRANSFER'
            ? t('month.transactions.transferHint')
            : t('month.transactions.addSubtitle')}
        </p>
      </div>

      {!isEdit ? (
        <button
          type="button"
          onClick={() => setKind(null)}
          className="self-start text-xs font-semibold text-[#526054] underline-offset-2 hover:underline"
        >
          {t('month.transactions.changeKind')}
        </button>
      ) : null}

      <label className="flex flex-col gap-[5px]">
        <span className="text-[13px] font-bold leading-[19px] text-[#202a20]">
          {t('common.fields.amount')}
        </span>
        <div className="relative">
          {currencySymbol ? (
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[15px] font-medium leading-[21px] text-[#202a20]">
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
        <span className="text-[13px] font-bold leading-[19px] text-[#202a20]">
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
        <span className="text-[13px] font-bold leading-[19px] text-[#202a20]">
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

      {error ? <p className="text-sm text-[#8b3a2a]">{error}</p> : null}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center rounded-[10px] bg-[#233b2b] px-[14px] py-[11px] text-[13px] font-bold leading-[19px] text-white disabled:opacity-50"
      >
        {isEdit ? t('common.saveChanges') : t('month.transactions.submitAdd')}
      </button>

      {onCancel ? (
        <button
          type="button"
          onClick={onCancel}
          className="inline-flex w-full items-center justify-center rounded-[10px] border border-[#dbdfd3] bg-white px-[14px] py-[11px] text-[13px] font-bold leading-[19px] text-[#202a20]"
        >
          {t('common.cancel')}
        </button>
      ) : null}
    </form>
  )
}
