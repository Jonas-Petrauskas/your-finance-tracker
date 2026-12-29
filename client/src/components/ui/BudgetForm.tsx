import { useId, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { amountToCents, centsToInput } from '../../lib/format'
import {
  categoriesForBudget,
  categoryLabel,
  type Category,
} from '../../lib/types'
import { AmountField } from './AmountField'
import { FormActions } from './FormActions'
import { SelectMenu, type SelectOption } from './SelectMenu'

export type BudgetFormValue =
  | { kind: 'month'; amountCents: number }
  | { kind: 'category'; category: Category; amountCents: number }

type Props = {
  currency: string
  monthCapCents: number | null
  usedCategories: Category[]
  editing: BudgetFormValue | null
  submitting?: boolean
  formError?: string | null
  onSubmit: (value: BudgetFormValue) => Promise<boolean>
  onCancel: () => void
}

export function BudgetForm({
  currency,
  monthCapCents,
  usedCategories,
  editing,
  submitting,
  formError,
  onSubmit,
  onCancel,
}: Props) {
  const { t } = useTranslation()
  const titleId = useId()
  const usedKey = usedCategories.slice().sort().join(',')
  const availableCategories = useMemo(() => {
    const used = new Set(usedKey.split(',').filter(Boolean))
    return categoriesForBudget().filter((category) =>
      editing?.kind === 'category' && editing.category === category
        ? true
        : !used.has(category),
    )
  }, [editing, usedKey])

  const canSetMonth = editing?.kind === 'month' || monthCapCents == null
  const [scope, setScope] = useState<'month' | 'category'>(
    editing?.kind ?? (canSetMonth ? 'month' : 'category'),
  )
  const [category, setCategory] = useState<Category>(
    editing?.kind === 'category'
      ? editing.category
      : (availableCategories[0] ?? 'FOOD'),
  )
  const [amount, setAmount] = useState(
    editing ? centsToInput(editing.amountCents) : '',
  )
  const [error, setError] = useState<string | null>(null)

  const categoryOptions: SelectOption<Category>[] = availableCategories.map(
    (value) => ({ value, label: categoryLabel(value) }),
  )

  const isEdit = editing != null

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
        if (scope === 'category' && !category) {
          setError(t('errors.validation.categoryRequired'))
          return
        }
        setError(null)
        void onSubmit(
          scope === 'month'
            ? { kind: 'month', amountCents }
            : { kind: 'category', category, amountCents },
        )
      }}
    >
      <div className="flex flex-col gap-1.5">
        <h2
          id={titleId}
          className="text-[28px] font-bold leading-[32px] tracking-[-1.2px] text-[var(--ink)] lg:text-[35px] lg:leading-[38px] lg:tracking-[-1.54px]"
        >
          {isEdit ? t('month.budgets.editTitle') : t('month.budgets.addTitle')}
        </h2>
        <p className="text-sm leading-5 text-[var(--muted)]">
          {t('month.budgets.formHint')}
        </p>
      </div>

      {!isEdit && canSetMonth && availableCategories.length > 0 ? (
        <div className="flex gap-1.5">
          {(['month', 'category'] as const).map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setScope(option)}
              className={
                scope === option
                  ? 'flex-1 rounded-[10px] bg-[var(--panel-raised)] px-2 py-2 text-[13px] font-bold text-[var(--brand)]'
                  : 'flex-1 rounded-[10px] border border-[var(--line)] px-2 py-2 text-[13px] font-semibold text-[var(--muted)]'
              }
            >
              {option === 'month'
                ? t('month.budgets.scopeMonth')
                : t('month.budgets.scopeCategory')}
            </button>
          ))}
        </div>
      ) : null}

      {scope === 'category' ? (
        <label className="flex flex-col gap-[5px]">
          <span className="text-[13px] font-bold leading-[19px] text-[var(--ink)]">
            {t('common.fields.category')}
          </span>
          <SelectMenu
            value={category}
            options={categoryOptions}
            onChange={(next) => setCategory(next)}
            disabled={isEdit}
          />
        </label>
      ) : null}

      <AmountField
        value={amount}
        currency={currency}
        placeholder={t('month.itemForm.amountPlaceholder')}
        onChange={setAmount}
        autoFocus
      />

      <FormActions
        error={error ?? formError}
        submitLabel={
          isEdit ? t('common.saveChanges') : t('month.budgets.submitAdd')
        }
        submitting={submitting}
        onCancel={onCancel}
      />
    </form>
  )
}
