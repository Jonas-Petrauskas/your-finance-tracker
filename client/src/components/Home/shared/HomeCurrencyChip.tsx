import iconDown from '../../../assets/home/icon-down.svg'
import { CurrencySetting } from '../../Settings/CurrencySetting'

type Props = {
  currency: string
}

export function HomeCurrencyChip({ currency }: Props) {
  return (
    <CurrencySetting
      currency={currency}
      variant="chip"
      leadingIcon={iconDown}
    />
  )
}
