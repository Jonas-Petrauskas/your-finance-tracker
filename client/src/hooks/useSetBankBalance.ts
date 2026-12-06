import { useMutation } from '@apollo/client'
import { SET_MONTH_BALANCES } from '../graphql/operations'
import { monthRefetch } from '../lib/apolloRefetch'

export function useSetBankBalance(year: number, month: number) {
  const [setMonthBalances, { loading }] = useMutation(SET_MONTH_BALANCES, {
    refetchQueries: [monthRefetch(year, month)],
  })

  async function save(
    monthId: string,
    bankBalanceCents: number,
    savingsCents: number,
  ) {
    await setMonthBalances({
      variables: { monthId, bankBalanceCents, savingsCents },
    })
  }

  return { loading, save }
}
