import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { amountToCents, centsToInput } from '../../lib/format'
import {
  ITEM_CHIPS,
  applyItemChip,
  type ItemChip,
} from '../../lib/itemChips'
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

type Props = {
  initial?: RecurringItem | null
  /** Soft defaults when creating (e.g. bill → BILL + today’s day). */
  intent?: ItemFormIntent
  onSubmit: (input: ItemInput) => Promise<void>
  onCancel?: () => void
  submitting?: boolean
}

function defaultsForIntent(intent: ItemFormIntent | undefined): {
  category: Category
  billingDay: string
} {
  if (intent === 'bill') {
    return {
      category: 'BILL',
      billingDay: String(new Date().getDate()),
    }
  }
  return { category: 'SUBSCRIPTION', billingDay: '' }
}

export function ItemForm({
  initial,
  intent = 'plan',
  onSubmit,
  onCancel,
  submitting,
}: Props) {
  const { t } = useTranslation()
  const isEdit = initial != null
  const createDefaults = defaultsForIntent(intent)

  const [name, setName] = useState(initial?.name ?? '')
  const [amount, setAmount] = useState(
    initial ? centsToInput(initial.amountCents) : '',
  )
  const [direction, setDirection] = useState<Direction>(
    initial?.direction ?? 'EXPENSE',
  )
  const [category, setCategory] = useState<Category>(
    initial?.category ?? createDefaults.category,
  )
  const [billingDay, setBillingDay] = useState(
    initial?.billingDay != null
      ? String(initial.billingDay)
      : createDefaults.billingDay,
  )
  const [notes, setNotes] = useState(initial?.notes ?? '')
  const [active, setActive] = useState(initial?.active ?? true)
  const [oneOff, setOneOff] = useState(initial?.oneOff ?? false)
  const [error, setError] = useState<string | null>(null)
  const [moreOpen, setMoreOpen] = useState(() => {
    if (!initial) return false
    return Boolean(
      initial.notes ||
        initial.oneOff ||
        !initial.active ||
        initial.direction === 'INCOME',
    )
  })
  const [selectedChipId, setSelectedChipId] = useState<string | null>(null)

  const categoryOptions = useMemo(
    () =>
      categoriesForDirection(direction).map((key) => ({
        value: key,
        label: categoryLabel(key),
      })),
    [direction],
  )

  useEffect(() => {
    const nextDefaults = defaultsForIntent(intent)
    setName(initial?.name ?? '')
    setAmount(initial ? centsToInput(initial.amountCents) : '')
    setDirection(initial?.direction ?? 'EXPENSE')
    setCategory(initial?.category ?? nextDefaults.category)
    setBillingDay(
      initial?.billingDay != null
        ? String(initial.billingDay)
        : nextDefaults.billingDay,
    )
    setNotes(initial?.notes ?? '')
    setActive(initial?.active ?? true)
    setOneOff(initial?.oneOff ?? false)
    setError(null)
    setSelectedChipId(null)
    setMoreOpen(
      initial
        ? Boolean(
            initial.notes ||
              initial.oneOff ||
              !initial.active ||
              initial.direction === 'INCOME',
          )
        : false,
    )
  }, [initial, intent])

  useEffect(() => {
    const allowed = categoriesForDirection(direction)
    if (!allowed.includes(category)) {
      setCategory(allowed[0]!)
    }
  }, [direction, category])

  function applyChip(chip: ItemChip) {
    const applied = applyItemChip(chip)
    setSelectedChipId(chip.id)
    if (applied.name) setName(applied.name)
    else setName('')
    setDirection(applied.direction)
    setCategory(applied.category)
  }

  return (
    <form
      className="grid gap-3 p-5 text-left"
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
          notes: notes.trim() || null,
          active,
          paid: initial?.paid ?? false,
          oneOff,
        }).then(() => {
          if (!initial) {
            const nextDefaults = defaultsForIntent(intent)
            setName('')
            setAmount('')
            setBillingDay(nextDefaults.billingDay)
            setCategory(nextDefaults.category)
            setDirection('EXPENSE')
            setNotes('')
            setActive(true)
            setOneOff(false)
            setSelectedChipId(null)
            setMoreOpen(false)
          }
        })
      }}
    >
      <div className="flex items-center justify-between gap-2">
        <h2 className="display text-lg font-semibold tracking-tight text-(--ink)">
          {isEdit ? t('month.itemForm.editTitle') : t('month.itemForm.addTitle')}
        </h2>
        {onCancel ? (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-md px-2 py-1 text-sm font-medium text-(--muted) hover:bg-(--accent-soft)/60 hover:text-(--ink)"
          >
            {t('common.cancel')}
          </button>
        ) : null}
      </div>

      {!isEdit ? (
        <div className="grid gap-2">
          <p className="text-xs font-medium uppercase tracking-wide text-(--muted)">
            {t('month.itemForm.chipsLabel')}
          </p>
          <div className="flex flex-wrap gap-2">
            {ITEM_CHIPS.map((chip) => {
              const selected = selectedChipId === chip.id
              return (
                <button
                  key={chip.id}
                  type="button"
                  onClick={() => applyChip(chip)}
                  className={`rounded-md border px-2.5 py-1 text-sm transition ${
                    selected
                      ? 'border-(--accent) bg-(--accent-soft) font-medium text-(--ink)'
                      : 'border-(--line) bg-white text-(--ink) hover:border-(--accent)/50'
                  }`}
                >
                  {t(`month.itemForm.chips.${chip.id}`)}
                </button>
              )
            })}
          </div>
        </div>
      ) : null}

      <label className="grid gap-1 text-sm">
        <span className="text-(--muted)">{t('common.fields.name')}</span>
        <input
          className="rounded-md border border-(--line) px-3 py-2"
          value={name}
          onChange={(event) => {
            setName(event.target.value)
            setSelectedChipId(null)
          }}
          placeholder={t('month.itemForm.namePlaceholder')}
          required
        />
      </label>

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="grid gap-1 text-sm">
          <span className="text-(--muted)">{t('common.fields.amount')}</span>
          <input
            className="rounded-md border border-(--line) px-3 py-2"
            inputMode="decimal"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            placeholder={t('month.itemForm.amountPlaceholder')}
            required
          />
        </label>

        <label className="grid gap-1 text-sm">
          <span className="text-(--muted)">
            {t('month.itemForm.billingDayLabel')}
          </span>
          <input
            className="rounded-md border border-(--line) px-3 py-2"
            inputMode="numeric"
            value={billingDay}
            onChange={(event) => setBillingDay(event.target.value)}
            placeholder={t('month.itemForm.billingDayPlaceholder')}
          />
        </label>
      </div>

      <button
        type="button"
        onClick={() => setMoreOpen((open) => !open)}
        className="justify-self-start text-sm font-medium text-(--accent) underline-offset-2 hover:underline"
        aria-expanded={moreOpen}
      >
        {moreOpen
          ? t('month.itemForm.moreHide')
          : t('month.itemForm.moreShow')}
      </button>

      {moreOpen ? (
        <div className="grid gap-3 border-t border-(--line) pt-3">
          <SelectMenu
            label={t('common.fields.category')}
            value={category}
            options={categoryOptions}
            onChange={(next) => {
              setCategory(next)
              if (!initial) setDirection(defaultDirectionForCategory(next))
            }}
          />

          <fieldset className="grid gap-2 text-sm">
            <legend className="text-(--muted)">
              {t('common.fields.direction')}
            </legend>
            <div className="flex gap-4">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="direction"
                  checked={direction === 'EXPENSE'}
                  onChange={() => {
                    setDirection('EXPENSE')
                    if (!categoriesForDirection('EXPENSE').includes(category)) {
                      setCategory('SUBSCRIPTION')
                    }
                  }}
                />
                {t('common.direction.expense')}
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="direction"
                  checked={direction === 'INCOME'}
                  onChange={() => {
                    setDirection('INCOME')
                    if (!categoriesForDirection('INCOME').includes(category)) {
                      setCategory('GOVERNMENT')
                    }
                  }}
                />
                {t('common.direction.income')}
              </label>
            </div>
          </fieldset>

          <label className="grid gap-1 text-sm">
            <span className="text-(--muted)">{t('month.itemForm.notesLabel')}</span>
            <textarea
              className="min-h-16 rounded-md border border-(--line) px-3 py-2"
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
            />
          </label>

          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={active}
              onChange={(event) => setActive(event.target.checked)}
            />
            {t('month.itemForm.activeHelp')}
          </label>

          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={oneOff}
              onChange={(event) => setOneOff(event.target.checked)}
            />
            {t('month.itemForm.oneOffHelp')}
          </label>
        </div>
      ) : null}

      {error ? <p className="text-sm text-(--expense)">{error}</p> : null}

      <button
        type="submit"
        disabled={submitting}
        className="btn-primary px-4 py-2 text-sm disabled:opacity-50"
      >
        {isEdit ? t('common.saveChanges') : t('month.itemForm.submitAdd')}
      </button>
    </form>
  )
}
