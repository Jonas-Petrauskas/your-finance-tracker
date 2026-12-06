import iconDown from '../../../assets/home/icon-down.svg'
import { CurrencySetting } from '../../Settings/CurrencySetting'

type Props = {
  currency: string
  year?: number
  month?: number
}

export function HomeCurrencyChip({ currency, year, month }: Props) {
  return (
    <CurrencySetting
      currency={currency}
      year={year}
      month={month}
      variant="chip"
      leadingIcon={iconDown}
    />
  )
}
