import { useMutation } from '@apollo/client'
import { SET_APPEARANCE } from '../graphql/operations'
import { homeAndMonthRefetch } from '../lib/apolloRefetch'

export function useSetAppearance(year?: number, month?: number) {
  const [setAppearance, { loading }] = useMutation(SET_APPEARANCE, {
    refetchQueries: homeAndMonthRefetch(year, month),
  })

  async function save(appearance: string) {
    await setAppearance({ variables: { appearance } })
  }

  return { loading, save }
}
