import { useEffect, useId, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { amountToCents, centsToInput } from '../../lib/format'
import type { Goal, GoalInput } from '../../lib/types'

type Props = {
  initial?: Goal | null
  currency: string
  submitting?: boolean
  onSubmit: (input: GoalInput) => Promise<unknown>
  onCancel: () => void
}

const fieldClass =
  'w-full rounded-[9px] border border-[#dbdfd3] bg-[#f7f6ef] px-3 py-[11px] text-[15px] font-medium leading-[21px] text-[#202a20] outline-none placeholder:text-[#526054]/60 focus:border-[#233b2b]'

export function GoalForm({
  initial,
  currency,
  submitting,
  onSubmit,
  onCancel,
}: Props) {
  const { t, i18n } = useTranslation()
  const titleId = useId()
  const [name, setName] = useState(initial?.name ?? '')
  const [target, setTarget] = useState(
    initial ? centsToInput(initial.targetCents) : '',
  )
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setName(initial?.name ?? '')
    setTarget(initial ? centsToInput(initial.targetCents) : '')
    setError(null)
  }, [initial])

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
        <p className="text-[10px] font-bold leading-[14px] tracking-[1.2px] text-[#526054]">
          {t('month.goals.formEyebrow')}
        </p>
        <h2
          id={titleId}
          className="text-[28px] font-bold leading-[32px] tracking-[-1.2px] text-[#202a20] lg:text-[35px] lg:leading-[38px] lg:tracking-[-1.54px]"
        >
          {isEdit ? t('month.goals.editTitle') : t('month.goals.addTitle')}
        </h2>
        <p className="text-sm leading-5 text-[#526054]">
          {isEdit
            ? t('month.goals.editSubtitle')
            : t('month.goals.addSubtitle')}
        </p>
      </div>

      <label className="flex flex-col gap-[5px]">
        <span className="text-[13px] font-bold leading-[19px] text-[#202a20]">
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
            value={target}
            onChange={(event) => setTarget(event.target.value)}
            placeholder={t('month.goals.targetPlaceholder')}
            required
          />
        </div>
      </label>

      {error ? <p className="text-sm text-[#8b3a2a]">{error}</p> : null}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center rounded-[10px] bg-[#233b2b] px-[14px] py-[11px] text-[13px] font-bold leading-[19px] text-white disabled:opacity-50"
      >
        {isEdit ? t('common.saveChanges') : t('month.goals.submitAdd')}
      </button>

      <button
        type="button"
        onClick={onCancel}
        className="inline-flex w-full items-center justify-center rounded-[10px] border border-[#dbdfd3] bg-white px-[14px] py-[11px] text-[13px] font-bold leading-[19px] text-[#202a20]"
      >
        {t('common.cancel')}
      </button>
    </form>
  )
}
