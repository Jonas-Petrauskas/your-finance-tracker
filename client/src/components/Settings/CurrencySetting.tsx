import { useTranslation } from 'react-i18next'
import { useSaveSetting } from '../../hooks/useSaveSetting'
import {
  isSupportedCurrency,
  SUPPORTED_CURRENCIES,
} from '../../lib/currencies'
import { SelectMenu } from '../ui/SelectMenu'

type Props = {
  currency: string
  year?: number
  month?: number
}

export function CurrencySetting({ currency, year, month }: Props) {
  const { t } = useTranslation()
  const { loading, save } = useSaveSetting('currency', year, month)
  const value = isSupportedCurrency(currency) ? currency : 'EUR'

  return (
    <div className="w-fit text-left">
      <SelectMenu
        label={t('common.fields.currency')}
        value={value}
        options={[...SUPPORTED_CURRENCIES]}
        disabled={loading}
        showCheck={false}
        compact
        onChange={(next) => {
          if (next !== currency) void save(next)
        }}
      />
    </div>
  )
}
