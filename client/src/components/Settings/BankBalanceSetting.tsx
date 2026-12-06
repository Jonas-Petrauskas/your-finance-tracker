import { useSetBankBalance } from '../../hooks/useSetBankBalance'
import { BankBalanceSettingView } from './BankBalanceSettingView'

type Props = {
  monthId: string
  bankBalanceCents: number
  savingsCents: number
  year: number
  month: number
}

export function BankBalanceSetting({
  monthId,
  bankBalanceCents,
  savingsCents,
  year,
  month,
}: Props) {
  const { loading, save } = useSetBankBalance(year, month)

  return (
    <BankBalanceSettingView
      bankBalanceCents={bankBalanceCents}
      savingsCents={savingsCents}
      loading={loading}
      onSave={(cashCents, nextSavingsCents) =>
        save(monthId, cashCents, nextSavingsCents)
      }
    />
  )
}
