import { useSetCurrency } from '../../hooks/useSetCurrency'
import { CurrencySettingView } from './CurrencySettingView'

type Props = {
  currency: string
  year?: number
  month?: number
  variant?: 'default' | 'chip'
  leadingIcon?: string
}

export function CurrencySetting({
  currency,
  year,
  month,
  variant,
  leadingIcon,
}: Props) {
  const { loading, save } = useSetCurrency(year, month)
  return (
    <CurrencySettingView
      currency={currency}
      loading={loading}
      onSave={save}
      variant={variant}
      leadingIcon={leadingIcon}
    />
  )
}
