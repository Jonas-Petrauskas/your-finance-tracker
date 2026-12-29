import { useId, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { amountToCents, centsToInput } from '../../lib/format'
import type { Goal, GoalInput } from '../../lib/types'
import { AmountField } from '../ui/AmountField'
import { fieldClass } from '../ui/fieldClass'
import { FormActions } from '../ui/FormActions'

type Props = {
  initial?: Goal | null
  currency: string
  submitting?: boolean
  submitError?: string | null
  onSubmit: (input: GoalInput) => Promise<unknown>
  onCancel: () => void
}

export function GoalForm({
  initial,
  currency,
  submitting,
  submitError,
  onSubmit,
  onCancel,
}: Props) {
  const { t } = useTranslation()
  const titleId = useId()
  const [name, setName] = useState(initial?.name ?? '')
  const [target, setTarget] = useState(
    initial ? centsToInput(initial.targetCents) : '',
  )
  const [error, setError] = useState<string | null>(null)

  const isEdit = initial != null

  return (
    <form
      className="flex flex-col gap-[17px] p-[18px] lg:p-8"
      aria-labelledby={titleId}
      onSubmit={(event) => {
        event.preventDefault()
        const targetCents = amountToCents(target)
        if (!name.trim()) {
          setError(t('errors.validation.nameRequired'))
          return
        }
        if (targetCents === null) {
          setError(t('errors.validation.positiveTarget'))
          return
        }
        setError(null)
        void onSubmit({ name: name.trim(), targetCents }).then(() => {
          if (!initial) {
            setName('')
            setTarget('')
          }
        })
      }}
    >
      <div className="flex flex-col gap-1.5">
        <h2
          id={titleId}
          className="text-[28px] font-bold leading-[32px] tracking-[-1.2px] text-[var(--ink)] lg:text-[35px] lg:leading-[38px] lg:tracking-[-1.54px]"
        >
          {isEdit ? t('month.goals.editTitle') : t('month.goals.addTitle')}
        </h2>
        <p className="text-sm leading-5 text-[var(--muted)]">
          {isEdit
            ? t('month.goals.editSubtitle')
            : t('month.goals.addSubtitle')}
        </p>
      </div>

      <label className="flex flex-col gap-[5px]">
        <span className="text-[13px] font-bold leading-[19px] text-[var(--ink)]">
          {t('common.fields.name')}
        </span>
        <input
          className={fieldClass}
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder={t('month.goals.namePlaceholder')}
          required
        />
      </label>

      <AmountField
        value={target}
        currency={currency}
        placeholder={t('month.goals.targetPlaceholder')}
        onChange={setTarget}
      />

      <FormActions
        error={error ?? submitError}
        submitLabel={
          isEdit ? t('common.saveChanges') : t('month.goals.submitAdd')
        }
        submitting={submitting}
        onCancel={onCancel}
      />
    </form>
  )
}
