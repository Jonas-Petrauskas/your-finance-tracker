import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { currencySymbol } from '../../lib/format'
import { fieldClass } from './fieldClass'

type Props = {
  value: string
  currency: string
  placeholder: string
  onChange: (value: string) => void
  autoFocus?: boolean
  className?: string
}

/** Money input with the currency symbol in front. */
export function AmountField({
  value,
  currency,
  placeholder,
  onChange,
  autoFocus,
  className = fieldClass,
}: Props) {
  const { t, i18n } = useTranslation()
  const symbol = useMemo(
    () => currencySymbol(currency, i18n.language),
    [currency, i18n.language],
  )

  return (
    <label className="flex flex-col gap-[5px]">
      <span className="text-[13px] font-bold leading-[19px] text-[var(--ink)]">
        {t('common.fields.amount')}
      </span>
      <div className="relative">
        {symbol ? (
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[15px] font-medium leading-[21px] text-[var(--ink)]">
            {symbol}
          </span>
        ) : null}
        <input
          className={`${className} ${symbol ? 'pl-7' : ''}`}
          inputMode="decimal"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          required
          autoFocus={autoFocus}
        />
      </div>
    </label>
  )
}
