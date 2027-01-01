import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { labelChoices, sameLabel } from '../../lib/transactionDraft'

type Props = {
  label: string
  value: string
  labels: string[]
  onChange: (value: string) => void
}

/** Optional label: tap one, tap again to clear, or name a new one. */
export function LabelChips({ label, value, labels, onChange }: Props) {
  const { t } = useTranslation()
  const [naming, setNaming] = useState(false)

  function finish(name: string) {
    setNaming(false)
    if (name.trim()) onChange(name.trim())
  }

  return (
    <div className="chips" role="group" aria-label={label}>
      {labelChoices(labels, value).map((name) => {
        const selected = sameLabel(name, value)
        return (
          <button
            key={name}
            type="button"
            className="chip"
            aria-pressed={selected}
            onClick={() => onChange(selected ? '' : name)}
          >
            <span className="truncate">{selected ? name : `+ ${name}`}</span>
          </button>
        )
      })}
      {naming ? (
        <input
          autoFocus
          className="chip chip-input"
          aria-label={t('month.transactions.newLabel')}
          placeholder={t('month.transactions.newLabelPlaceholder')}
          maxLength={32}
          onBlur={(event) => finish(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter') {
              event.preventDefault()
              finish(event.currentTarget.value)
            } else if (event.key === 'Escape') {
              event.stopPropagation()
              finish('')
            }
          }}
        />
      ) : (
        <button
          type="button"
          className="chip chip-new"
          onClick={() => setNaming(true)}
        >
          + {t('month.transactions.newLabel')}
        </button>
      )}
    </div>
  )
}
