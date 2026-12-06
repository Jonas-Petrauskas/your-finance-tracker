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

export type ItemFormIntent = 'plan' | 'bill'

type BillKind = 'bill' | 'expense'

type Props = {
  initial?: RecurringItem | null
  /** Soft defaults when creating (e.g. bill → BILL + today’s day). */
  intent?: ItemFormIntent
  year: number
  month: number
  monthLabel: string
  currency: string
  onSubmit: (input: ItemInput) => Promise<void>
  onCancel?: () => void
  submitting?: boolean
}

function defaultsForIntent(intent: ItemFormIntent | undefined): {
  billKind: BillKind
  category: Category
  direction: Direction
  billingDay: string
  oneOff: boolean
} {
  if (intent === 'bill') {
    return {
      billKind: 'bill',
      category: 'BILL',
      direction: 'EXPENSE',
      billingDay: String(new Date().getDate()),
      oneOff: false,
    }
  }
  return {
    billKind: 'expense',
    category: 'OTHER',
    direction: 'EXPENSE',
    billingDay: '',
    oneOff: false,
  }
}

function billKindFromCategory(category: Category): BillKind {
  return category === 'BILL' ? 'bill' : 'expense'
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
  'w-full rounded-[9px] border border-[#dbdfd3] bg-[#f7f6ef] px-3 py-[11px] text-[15px] font-medium leading-[21px] text-[#202a20] outline-none placeholder:text-[#526054]/60 focus:border-[#233b2b]'

export function ItemForm({
  initial,
  intent = 'plan',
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
  const dueDateInputRef = useRef<HTMLInputElement>(null)
  const isEdit = initial != null
  const isPlan = intent === 'plan'
  const createDefaults = defaultsForIntent(intent)

  const [billKind, setBillKind] = useState<BillKind>(
    initial ? billKindFromCategory(initial.category) : createDefaults.billKind,
  )
  const [name, setName] = useState(initial?.name ?? '')
  const [amount, setAmount] = useState(
    initial ? centsToInput(initial.amountCents) : '',
  )
  const [direction, setDirection] = useState<Direction>(
    initial?.direction ?? createDefaults.direction,
  )
  const [category, setCategory] = useState<Category>(
    initial?.category ?? createDefaults.category,
  )
  const [billingDay, setBillingDay] = useState(
    initial?.billingDay != null
      ? String(initial.billingDay)
      : createDefaults.billingDay,
  )
  const [active, setActive] = useState(initial?.active ?? true)
  const [oneOff, setOneOff] = useState(
    initial?.oneOff ?? createDefaults.oneOff,
  )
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
    const nextDefaults = defaultsForIntent(intent)
    setBillKind(
      initial ? billKindFromCategory(initial.category) : nextDefaults.billKind,
    )
    setName(initial?.name ?? '')
    setAmount(initial ? centsToInput(initial.amountCents) : '')
    setDirection(initial?.direction ?? nextDefaults.direction)
    setCategory(initial?.category ?? nextDefaults.category)
    setBillingDay(
      initial?.billingDay != null
        ? String(initial.billingDay)
        : nextDefaults.billingDay,
    )
    setActive(initial?.active ?? true)
    setOneOff(initial?.oneOff ?? nextDefaults.oneOff)
    setError(null)
  }, [initial, intent])

  useEffect(() => {
    const allowed = categoriesForDirection(direction)
    if (!allowed.includes(category)) {
      setCategory(allowed[0]!)
    }
  }, [direction, category])

  function applyBillKind(next: BillKind) {
    setBillKind(next)
    setDirection('EXPENSE')
    if (next === 'bill') {
      setCategory('BILL')
      if (!billingDay.trim()) {
        setBillingDay(String(new Date().getDate()))
      }
    } else {
      setCategory('OTHER')
    }
  }

  function applyPlanDirection(next: Direction) {
    setDirection(next)
    setBillKind('expense')
    if (next === 'INCOME') {
      setCategory(
        categoriesForDirection('INCOME').includes(category)
          ? category
          : 'OTHER',
      )
    } else {
      setCategory(
        categoriesForDirection('EXPENSE').includes(category)
          ? category
          : 'OTHER',
      )
    }
  }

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

  const title = isEdit
    ? t('month.itemForm.editTitle')
    : isPlan
      ? t('month.itemForm.addTitlePlan')
      : billKind === 'bill'
        ? t('month.itemForm.addTitleBill')
        : t('month.itemForm.addTitleExpense')

  const subtitle = isPlan
    ? t('month.itemForm.addSubtitlePlan')
    : billKind === 'bill'
      ? t('month.itemForm.addSubtitleBill')
      : t('month.itemForm.addSubtitleExpense')

  const submitLabel = isEdit
    ? t('common.saveChanges')
    : isPlan
      ? t('month.itemForm.submitSaveItem')
      : billKind === 'bill'
        ? t('month.itemForm.submitSaveBill')
        : t('month.itemForm.submitSaveExpense')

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
        void onSubmit({
          name: name.trim(),
          amountCents,
          category,
          direction,
          billingDay: parsedBillingDay,
          notes: null,
          active,
          paid: initial?.paid ?? false,
          oneOff,
        }).then(() => {
          if (!initial) {
            const nextDefaults = defaultsForIntent(intent)
            setBillKind(nextDefaults.billKind)
            setName('')
            setAmount('')
            setBillingDay(nextDefaults.billingDay)
            setCategory(nextDefaults.category)
            setDirection(nextDefaults.direction)
            setActive(true)
            setOneOff(nextDefaults.oneOff)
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
              className="text-[28px] font-bold leading-[32px] tracking-[-1.2px] text-[#202a20] lg:text-[35px] lg:leading-[38px] lg:tracking-[-1.54px]"
            >
              {title}
            </h2>
            <p className="text-sm leading-5 text-[#526054]">{subtitle}</p>
          </div>

          {!isEdit ? (
            <div className="flex flex-col gap-1.5">
              <p className="text-[13px] font-bold leading-[19px] text-[#202a20]">
                {t('month.itemForm.chipsLabel')}
              </p>
              <div className="flex gap-1.5">
                {isPlan
                  ? (
                      [
                        {
                          id: 'EXPENSE' as const,
                          label: t('month.itemForm.kindExpense'),
                        },
                        {
                          id: 'INCOME' as const,
                          label: t('month.itemForm.kindIncome'),
                        },
                      ] as const
                    ).map((option) => {
                      const selected = direction === option.id
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => applyPlanDirection(option.id)}
                          className={`inline-flex items-center rounded-lg px-2.5 py-[7px] text-xs font-semibold leading-[17px] text-[#202a20] ${
                            selected
                              ? 'bg-[#e9f1db]'
                              : 'border border-[#dbdfd3] bg-white'
                          }`}
                        >
                          {option.label}
                        </button>
                      )
                    })
                  : (
                      [
                        {
                          id: 'bill' as const,
                          label: t('month.itemForm.kindBill'),
                        },
                        {
                          id: 'expense' as const,
                          label: t('month.itemForm.kindExpense'),
                        },
                      ] as const
                    ).map((option) => {
                      const selected = billKind === option.id
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => applyBillKind(option.id)}
                          className={`inline-flex items-center rounded-lg px-2.5 py-[7px] text-xs font-semibold leading-[17px] text-[#202a20] ${
                            selected
                              ? 'bg-[#e9f1db]'
                              : 'border border-[#dbdfd3] bg-white'
                          }`}
                        >
                          {option.label}
                        </button>
                      )
                    })}
              </div>
            </div>
          ) : null}

          <label className="flex flex-col gap-[5px]">
            <span className="text-[13px] font-bold leading-[19px] text-[#202a20]">
              {t('common.fields.name')}
            </span>
            <input
              className={fieldClass}
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder={
                isPlan
                  ? t('month.itemForm.namePlaceholderPlan')
                  : t('month.itemForm.namePlaceholder')
              }
              required
            />
          </label>

          <div className="flex gap-2">
            <label className="flex min-w-0 flex-1 flex-col gap-[5px]">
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
                />
              </div>
            </label>

            <div className="flex min-w-0 flex-1 flex-col gap-[5px]">
              <span className="text-[13px] font-bold leading-[19px] text-[#202a20]">
                {isPlan
                  ? t('month.itemForm.dueDateOptionalLabel')
                  : t('month.itemForm.dueDateLabel')}
              </span>
              <div className="relative">
                <input
                  ref={dueDateInputRef}
                  className={`absolute inset-0 opacity-0 ${
                    isPlan && !dueDateIso ? 'pointer-events-none' : ''
                  }`}
                  type="date"
                  value={dueDateIso}
                  min={dueDateMin}
                  max={dueDateMax}
                  onChange={(event) => {
                    const value = event.target.value
                    if (!value) {
                      setBillingDay('')
                      return
                    }
                    const day = Number(value.slice(8, 10))
                    setBillingDay(String(day))
                  }}
                  aria-label={
                    dueDateIso
                      ? formatDueDateDisplay(
                          year,
                          month,
                          Number(billingDay),
                          i18n.language,
                        )
                      : isPlan
                        ? t('month.itemForm.dueDateOptionalLabel')
                        : t('month.itemForm.dueDateLabel')
                  }
                />
                {isPlan && !dueDateIso ? (
                  <button
                    type="button"
                    onClick={openDueDatePicker}
                    className={`${fieldClass} text-left`}
                  >
                    {t('month.itemForm.noDueDate')}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={openDueDatePicker}
                    className={`${fieldClass} pointer-events-none text-left`}
                    tabIndex={-1}
                    aria-hidden
                  >
                    {dueDateIso
                      ? formatDueDateDisplay(
                          year,
                          month,
                          Number(billingDay),
                          i18n.language,
                        )
                      : t('month.itemForm.dueDateLabel')}
                  </button>
                )}
              </div>
              {isPlan && dueDateIso ? (
                <button
                  type="button"
                  onClick={() => setBillingDay('')}
                  className="self-start text-xs font-semibold text-[#526054] underline-offset-2 hover:underline"
                >
                  {t('month.itemForm.clearDueDate')}
                </button>
              ) : null}
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <p className="text-[13px] font-bold leading-[19px] text-[#202a20]">
              {t('month.itemForm.recurrenceLabel')}
            </p>
            <div className="flex gap-1.5">
              {(
                [
                  {
                    id: 'monthly' as const,
                    label: t('month.itemForm.recurrenceMonthly'),
                    oneOff: false,
                  },
                  {
                    id: 'oneTime' as const,
                    label: t('month.itemForm.recurrenceOneTime'),
                    oneOff: true,
                  },
                ] as const
              ).map((option) => {
                const selected = oneOff === option.oneOff
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => {
                      setOneOff(option.oneOff)
                      setActive(true)
                    }}
                    className={`inline-flex min-w-0 flex-1 items-center justify-center rounded-lg px-2.5 py-[7px] text-xs font-semibold leading-[17px] text-[#202a20] ${
                      selected
                        ? 'bg-[#e9f1db]'
                        : 'border border-[#dbdfd3] bg-white'
                    }`}
                  >
                    {option.label}
                  </button>
                )
              })}
            </div>
          </div>

          {direction === 'EXPENSE' ? (
            <SelectMenu
              label={t('common.fields.category')}
              value={category}
              options={categoryOptions}
              onChange={(next) => {
                setCategory(next)
                setBillKind(billKindFromCategory(next))
                if (!initial) {
                  setDirection(defaultDirectionForCategory(next))
                }
              }}
            />
          ) : null}

          {error ? (
            <p className="text-sm text-[#8b3a2a]">{error}</p>
          ) : null}

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex w-full items-center justify-center rounded-[10px] bg-[#233b2b] px-[14px] py-[11px] text-[13px] font-bold leading-[19px] text-white disabled:opacity-50"
          >
            {submitLabel}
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
