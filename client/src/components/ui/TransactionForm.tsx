import { useQuery } from '@apollo/client'
import { useCallback, useEffect, useId, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { GET_LABELS } from '../../graphql/operations'
import { amountToCents, centsToInput } from '../../lib/format'
import { daysInMonth, defaultMonthDay } from '../../lib/runway'
import {
  categoriesForTransactionKind,
  categoryLabel,
  defaultCategoryForTransactionKind,
  type Category,
  type Label,
  type Transaction,
  type TransactionInput,
  type TransactionKind,
} from '../../lib/types'
import { AmountField } from './AmountField'
import { ConfirmDialog } from './ConfirmDialog'
import { FormActions } from './FormActions'
import { LabelField } from './LabelField'
import { MonthDateField } from './MonthDateField'
import { SelectMenu, type SelectOption } from './SelectMenu'

type Props = {
  initial?: Transaction | null
  year: number
  month: number
  monthLabel: string
  currency: string
  onSubmit: (input: TransactionInput) => Promise<void>
  onCancel: () => void
  onBindClose: (requestClose: () => void) => void
  submitting?: boolean
  submitError?: string | null
}

type LabelsData = {
  labels: Label[]
}

const fieldClass =
  'w-full rounded-[9px] border border-[var(--line)] bg-[var(--panel-raised)] px-3 py-[11px] text-[15px] font-medium leading-[21px] text-[var(--ink)] outline-none placeholder:text-[var(--muted)] focus:border-[var(--brand)]'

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
  submitError,
}: Props) {
  const { t } = useTranslation()
  const titleId = useId()
  const isEdit = initial != null
  const { data: labelsData } = useQuery<LabelsData>(GET_LABELS)
  const labels = labelsData?.labels ?? []
  const [kind, setKind] = useState<TransactionKind>(initial?.kind ?? 'EXPENSE')
  const [name, setName] = useState(initial?.name ?? '')
  const [amount, setAmount] = useState(
    initial ? centsToInput(initial.amountCents) : '',
  )
  const [category, setCategory] = useState<Category>(
    initial?.category ?? 'FOOD',
  )
  const [occurredOn, setOccurredOn] = useState(
    initial?.occurredOn ?? defaultMonthDay(year, month),
  )
  const [labelName, setLabelName] = useState(initial?.label?.name ?? '')
  const [error, setError] = useState<string | null>(null)
  const [askDiscard, setAskDiscard] = useState(false)

  const dirty =
    !isEdit &&
    (amount.trim() !== '' ||
      name.trim() !== '' ||
      kind !== 'EXPENSE' ||
      category !== 'FOOD' ||
      occurredOn !== defaultMonthDay(year, month) ||
      labelName.trim() !== '')

  const requestClose = useCallback(() => {
    if (dirty) {
      setAskDiscard(true)
      return
    }
    onCancel()
  }, [dirty, onCancel])

  useEffect(() => {
    onBindClose(requestClose)
  }, [onBindClose, requestClose])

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
          void (async () => {
            try {
              await onSubmit({
                kind,
                name: name.trim(),
                amountCents,
                category: kind === 'TRANSFER' ? 'OTHER' : category,
                occurredOn,
                notes: initial?.notes ?? null,
                labelName: labelName.trim() ? labelName.trim() : null,
              })
              if (!initial) {
                setName('')
                setAmount('')
                setKind('EXPENSE')
                setCategory('FOOD')
                setLabelName('')
              }
            } catch {
              // Parent submitError stays visible in the form.
            }
          })()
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

        <AmountField
          value={amount}
          currency={currency}
          placeholder={t('month.itemForm.amountPlaceholder')}
          onChange={setAmount}
          autoFocus
          className={fieldClass}
        />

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

        <MonthDateField
          label={t('month.transactions.dateLabel')}
          year={year}
          month={month}
          day={occurredOn}
          onChange={(day) => {
            if (day != null) setOccurredOn(day)
          }}
          className={fieldClass}
        />

        {kind !== 'TRANSFER' ? (
          <SelectMenu
            label={t('common.fields.category')}
            value={category}
            options={categoryOptions}
            onChange={(next) => setCategory(next)}
          />
        ) : null}

        <LabelField
          label={t('month.transactions.label')}
          optionalLabel={t('month.transactions.labelOptional')}
          placeholder={t('month.transactions.labelPlaceholder')}
          value={labelName}
          labels={labels}
          onChange={setLabelName}
          className={fieldClass}
        />

        <FormActions
          error={error ?? submitError}
          submitLabel={
            isEdit ? t('common.saveChanges') : t('month.transactions.submitAdd')
          }
          submitting={submitting}
          onCancel={requestClose}
        />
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
          onCancel()
        }}
      />
    </>
  )
}
