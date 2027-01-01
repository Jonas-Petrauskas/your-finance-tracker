import { useId, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { currencySymbol } from '../../../lib/format'
import { monthName } from '../../../lib/homePulse'
import {
  dayChoices,
  draftDateLabel,
  neighborMonth,
  sameDate,
  type DraftRepeat,
  type TransactionDraft,
} from '../../../lib/transactionDraft'
import {
  categoriesForDirection,
  categoryLabel,
  type Direction,
  type MonthListItem,
} from '../../../lib/types'
import { CalendarMenu } from '../../ui/CalendarMenu'
import { CategoryIcon } from '../../ui/CategoryIcon'
import { CategoryMenu } from '../../ui/CategoryMenu'
import { CalendarIcon, CloseIcon, RepeatIcon } from '../../ui/icons'
import { LabelChips } from '../../ui/LabelChips'
import { OptionMenu } from '../../ui/OptionMenu'
import { PickerRow } from '../../ui/PickerRow'
import { SegmentedControl } from '../../ui/SegmentedControl'

type Props = {
  draft: TransactionDraft
  amountMissing: boolean
  ready: boolean
  months: MonthListItem[]
  currency: string
  labels: string[]
  saving: boolean
  saveError: string | null
  onChange: (patch: Partial<TransactionDraft>) => void
  onKind: (kind: Direction) => void
  /** False when the amount is missing. */
  onSave: () => boolean
  onClose: () => void
}

const REPEAT_COPY: Record<DraftRepeat, string> = {
  NEVER: 'month.transactions.repeatNever',
  MONTHLY: 'month.transactions.repeatMonthly',
}

/** Dumb: the add panel's type, amount, category, date, repeat, and details. */
export function AddTransactionForm({
  draft,
  amountMissing,
  ready,
  months,
  currency,
  labels,
  saving,
  saveError,
  onChange,
  onKind,
  onSave,
  onClose,
}: Props) {
  const { t, i18n } = useTranslation()
  const id = useId()
  const formRef = useRef<HTMLFormElement>(null)
  const amountRef = useRef<HTMLInputElement>(null)
  const choices = dayChoices(months)
  const shortcut = choices.find((choice) => sameDate(choice.date, draft.date))

  return (
    <form
      ref={formRef}
      noValidate
      className="add-form"
      data-kind={draft.kind}
      onSubmit={(event) => {
        event.preventDefault()
        if (!onSave()) amountRef.current?.focus()
      }}
    >
      <div className="add-form-head" data-panel-drag>
        <button
          type="button"
          className="add-form-close"
          aria-label={t('common.close')}
          onClick={onClose}
        >
          <CloseIcon />
        </button>
        <SegmentedControl
          label={t('month.transactions.kindLabel')}
          value={draft.kind}
          options={[
            { value: 'INCOME', label: t('month.transactions.kindIncome') },
            { value: 'EXPENSE', label: t('month.transactions.kindExpense') },
          ]}
          onChange={onKind}
        />
      </div>

      <div className="add-form-body">
        <section className="add-form-card">
          <label className={`add-form-amount${draft.amount ? '' : ' is-empty'}`}>
            <span aria-hidden>{currencySymbol(currency, i18n.language)}</span>
            <input
              ref={amountRef}
              data-autofocus
              inputMode="decimal"
              autoComplete="off"
              maxLength={14}
              placeholder="0"
              aria-label={t('common.fields.amount')}
              aria-invalid={amountMissing || undefined}
              aria-describedby={amountMissing ? `${id}-amount` : undefined}
              value={draft.amount}
              onChange={(event) => onChange({ amount: event.target.value })}
            />
          </label>
          {amountMissing ? (
            <p id={`${id}-amount`} className="add-form-error" role="alert">
              {t('errors.validation.positiveAmount')}
            </p>
          ) : null}

          <PickerRow
            label={t('common.fields.category')}
            value={categoryLabel(draft.category)}
            icon={<CategoryIcon category={draft.category} />}
          >
            {(close) => (
              <CategoryMenu
                value={draft.category}
                categories={categoriesForDirection(draft.kind)}
                onChoose={(category) => {
                  onChange({ category })
                  close()
                }}
              />
            )}
          </PickerRow>

          <PickerRow
            label={t('month.transactions.dateLabel')}
            value={
              shortcut
                ? t(`month.transactions.${shortcut.key}`)
                : draftDateLabel(draft.date, i18n.language)
            }
            icon={<CalendarIcon />}
          >
            {(close) => (
              <CalendarMenu
                value={draft.date}
                months={months}
                choices={choices}
                onChoose={(date) => {
                  onChange({ date })
                  close()
                }}
              />
            )}
          </PickerRow>

          <PickerRow
            label={t('month.transactions.repeat')}
            value={t(REPEAT_COPY[draft.repeat])}
            icon={<RepeatIcon />}
          >
            {(close) => (
              <OptionMenu
                value={draft.repeat}
                options={(['NEVER', 'MONTHLY'] as const).map((value) => ({
                  value,
                  label: t(REPEAT_COPY[value]),
                }))}
                onChoose={(repeat) => {
                  onChange({ repeat })
                  close()
                }}
              />
            )}
          </PickerRow>
        </section>

        <section className="add-form-card add-form-details">
          <h3 id={`${id}-description`}>
            {t('month.transactions.description')}
            <small>{t('month.transactions.labelOptional')}</small>
          </h3>
          <textarea
            className="add-form-description"
            aria-labelledby={`${id}-description`}
            maxLength={120}
            placeholder={
              draft.kind === 'INCOME'
                ? t('month.transactions.incomeDescription')
                : t('month.transactions.expenseDescription')
            }
            value={draft.description}
            onChange={(event) =>
              onChange({ description: event.target.value.replace(/\n/g, ' ') })
            }
            onKeyDown={(event) => {
              if (event.key !== 'Enter' || event.nativeEvent.isComposing) return
              event.preventDefault()
              formRef.current?.requestSubmit()
            }}
          />
          {draft.repeat === 'MONTHLY' ? (
            // Scheduled bills have no labels, so say where this one goes instead.
            <p className="add-form-hint">
              {neighborMonth(months, draft.date, 1)
                ? t('month.transactions.repeatHintOlder', {
                    month: monthName(
                      draft.date.year,
                      draft.date.month,
                      i18n.language,
                    ),
                  })
                : t('month.transactions.repeatHint')}
            </p>
          ) : (
            <>
              <h3>
                {t('month.transactions.label')}
                <small>{t('month.transactions.labelOptional')}</small>
              </h3>
              <LabelChips
                label={t('month.transactions.label')}
                value={draft.labelName}
                labels={labels}
                onChange={(labelName) => onChange({ labelName })}
              />
            </>
          )}
        </section>
      </div>

      <div className="add-form-foot">
        {saveError ? (
          <p className="add-form-error" role="alert">
            {saveError}
          </p>
        ) : null}
        <button
          type="submit"
          className={`add-form-submit${ready ? ' is-ready' : ''}`}
          disabled={saving}
        >
          {t('month.transactions.submitAdd')}
        </button>
      </div>
    </form>
  )
}
