import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { amountToCents, centsToInput } from '../../lib/format'
import { daysInMonth } from '../../lib/runway'
import {
  categoriesForDirection,
  categoryLabel,
  defaultDirectionForCategory,
  type Category,
  type Direction,
  type ItemInput,
  type RecurringItem,
} from '../../lib/types'
import { SelectMenu } from './SelectMenu'

type Props = {
  initial?: RecurringItem | null
  year: number
  month: number
  monthLabel: string
  currency: string
  onSubmit: (input: ItemInput) => Promise<void>
  onCancel?: () => void
  submitting?: boolean
  submitError?: string | null
}

function formatDueDateDisplay(
  year: number,
  month: number,
  day: number,
  locale: string,
): string {
  return new Intl.DateTimeFormat(locale, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(year, month - 1, day))
}

function toIsoDate(year: number, month: number, day: number): string {
  const safeDay = Math.min(Math.max(day, 1), daysInMonth(year, month))
  return `${year}-${String(month).padStart(2, '0')}-${String(safeDay).padStart(2, '0')}`
}

const fieldClass =
  'w-full rounded-[9px] border border-[var(--line)] bg-[var(--panel-raised)] px-3 py-[11px] text-[15px] font-medium leading-[21px] text-[var(--ink)] outline-none placeholder:text-[var(--muted)]/60 focus:border-[var(--brand)]'

function todayBillingDay(year: number, month: number) {
  const today = new Date()
  if (today.getFullYear() === year && today.getMonth() + 1 === month) {
    return String(today.getDate())
  }
  return '1'
}

export function ItemForm({
  initial,
  year,
  month,
  monthLabel,
  currency,
  onSubmit,
  onCancel,
  submitting,
  submitError,
}: Props) {
  const { t, i18n } = useTranslation()
  const titleId = useId()
  const dueDateInputRef = useRef<HTMLInputElement>(null)
  const isEdit = initial != null

  const [name, setName] = useState(initial?.name ?? '')
  const [amount, setAmount] = useState(
    initial ? centsToInput(initial.amountCents) : '',
  )
  const [direction, setDirection] = useState<Direction>(
    initial?.direction ?? 'EXPENSE',
  )
  const [category, setCategory] = useState<Category>(
    initial?.category ?? 'BILL',
  )
  const [billingDay, setBillingDay] = useState(
    initial?.billingDay != null
      ? String(initial.billingDay)
      : todayBillingDay(year, month),
  )
  const [active, setActive] = useState(initial?.active ?? true)
  const [error, setError] = useState<string | null>(null)

  const categoryOptions = useMemo(
    () =>
      categoriesForDirection(direction).map((key) => ({
        value: key,
        label: categoryLabel(key),
      })),
    [direction],
  )

  const dueDateIso = useMemo(() => {
    if (!billingDay.trim()) return ''
    const day = Number(billingDay)
    if (!Number.isInteger(day) || day < 1 || day > 31) return ''
    return toIsoDate(year, month, day)
  }, [billingDay, year, month])

  const dueDateMax = toIsoDate(year, month, daysInMonth(year, month))
  const dueDateMin = toIsoDate(year, month, 1)

  useEffect(() => {
    setName(initial?.name ?? '')
    setAmount(initial ? centsToInput(initial.amountCents) : '')
    setDirection(initial?.direction ?? 'EXPENSE')
    setCategory(initial?.category ?? 'BILL')
    setBillingDay(
      initial?.billingDay != null
        ? String(initial.billingDay)
        : todayBillingDay(year, month),
    )
    setActive(initial?.active ?? true)
    setError(null)
  }, [initial, year, month])

  useEffect(() => {
    const allowed = categoriesForDirection(direction)
    if (!allowed.includes(category)) {
      setCategory(allowed[0]!)
    }
  }, [direction, category])

  function applyDirection(next: Direction) {
    setDirection(next)
    const allowed = categoriesForDirection(next)
    setCategory(allowed.includes(category) ? category : (allowed[0] ?? 'OTHER'))
  }

  const directionOptions = [
    { id: 'EXPENSE' as const, label: t('month.itemForm.kindExpense') },
    { id: 'INCOME' as const, label: t('month.itemForm.kindIncome') },
  ]

  function openDueDatePicker() {
    const input = dueDateInputRef.current
    if (!input) return
    if (typeof input.showPicker === 'function') {
      input.showPicker()
      return
    }
    input.focus()
    input.click()
  }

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
        let parsedBillingDay: number | null = null
        if (billingDay.trim()) {
          parsedBillingDay = Number(billingDay)
          if (
            !Number.isInteger(parsedBillingDay) ||
            parsedBillingDay < 1 ||
            parsedBillingDay > 31
          ) {
            setError(t('errors.validation.billingDayRange'))
            return
          }
        }
        setError(null)
        void (async () => {
          try {
            await onSubmit({
              name: name.trim(),
              amountCents,
              category,
              direction,
              billingDay: parsedBillingDay,
              notes: initial?.notes ?? null,
              active,
              paid: initial?.paid ?? false,
            })
            if (!initial) {
              setName('')
              setAmount('')
              setBillingDay(todayBillingDay(year, month))
              setCategory('BILL')
              setDirection('EXPENSE')
              setActive(true)
            }
          } catch {
            // Parent submitError stays visible in the form.
          }
        })()
      }}
    >
      <div className="flex flex-col gap-1.5">
        <p className="text-[13px] leading-5 text-[var(--muted)]">{monthLabel}</p>
        <h2
          id={titleId}
          className="text-[28px] font-bold leading-[32px] tracking-[-1.2px] text-[var(--ink)] lg:text-[35px] lg:leading-[38px] lg:tracking-[-1.54px]"
        >
          {isEdit
            ? t('month.itemForm.editTitle')
            : t('month.itemForm.addTitleScheduled')}
        </h2>
        <p className="text-sm leading-5 text-[var(--muted)]">
          {t('month.itemForm.addSubtitleScheduled')}
        </p>
      </div>

      <div className="flex flex-col gap-1.5">
        <p className="text-[13px] font-bold leading-[19px] text-[var(--ink)]">
          {t('month.itemForm.chipsLabel')}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {directionOptions.map((option) => {
            const selected = direction === option.id
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => applyDirection(option.id)}
                className={`inline-flex items-center rounded-lg px-2.5 py-[7px] text-xs font-semibold leading-[17px] text-[var(--ink)] ${
                  selected
                    ? 'bg-[var(--panel-raised)]'
                    : 'border border-[var(--line)] bg-[var(--panel)]'
                }`}
              >
                {option.label}
              </button>
            )
          })}
        </div>
      </div>

      <label className="flex flex-col gap-[5px]">
        <span className="text-[13px] font-bold leading-[19px] text-[var(--ink)]">
          {t('common.fields.name')}
        </span>
        <input
          className={fieldClass}
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder={t('month.itemForm.namePlaceholder')}
          required
        />
      </label>

      <div className="flex gap-2">
        <label className="flex min-w-0 flex-1 flex-col gap-[5px]">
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
            />
          </div>
        </label>

        <div className="flex min-w-0 flex-1 flex-col gap-[5px]">
          <span className="text-[13px] font-bold leading-[19px] text-[var(--ink)]">
            {t('month.itemForm.dueDateOptionalLabel')}
          </span>
          <div className="relative">
            <input
              ref={dueDateInputRef}
              className="sr-only"
              type="date"
              value={dueDateIso || dueDateMin}
              min={dueDateMin}
              max={dueDateMax}
              tabIndex={-1}
              onChange={(event) => {
                const value = event.target.value
                if (!value) {
                  setBillingDay('')
                  return
                }
                const day = Number(value.slice(8, 10))
                setBillingDay(String(day))
              }}
            />
            <button
              type="button"
              onClick={openDueDatePicker}
              className={`${fieldClass} text-left`}
              aria-label={
                dueDateIso
                  ? formatDueDateDisplay(
                      year,
                      month,
                      Number(billingDay),
                      i18n.language,
                    )
                  : t('month.itemForm.dueDateOptionalLabel')
              }
            >
              {dueDateIso
                ? formatDueDateDisplay(
                    year,
                    month,
                    Number(billingDay),
                    i18n.language,
                  )
                : t('month.itemForm.noDueDate')}
            </button>
          </div>
          {dueDateIso ? (
            <button
              type="button"
              onClick={() => setBillingDay('')}
              className="self-start text-xs font-semibold text-[var(--muted)] underline-offset-2 hover:underline"
            >
              {t('month.itemForm.clearDueDate')}
            </button>
          ) : null}
        </div>
      </div>

      {direction === 'EXPENSE' || direction === 'INCOME' ? (
        <SelectMenu
          label={t('common.fields.category')}
          value={category}
          options={categoryOptions}
          onChange={(next) => {
            setCategory(next)
            if (!initial) {
              setDirection(defaultDirectionForCategory(next))
            }
          }}
        />
      ) : null}

      {error || submitError ? (
        <p className="text-sm text-[var(--expense)]">{error ?? submitError}</p>
      ) : null}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center rounded-[10px] bg-[var(--brand)] px-[14px] py-[11px] text-[13px] font-bold leading-[19px] text-[var(--on-accent)] disabled:opacity-50"
      >
        {isEdit ? t('common.saveChanges') : t('month.itemForm.submitSaveScheduled')}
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
