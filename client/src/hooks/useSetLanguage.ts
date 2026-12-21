import { useMutation } from '@apollo/client'
import { SET_LANGUAGE } from '../graphql/operations'
import { homeAndMonthRefetch } from '../lib/apolloRefetch'

export function useSetLanguage(year?: number, month?: number) {
  const [setLanguage, { loading }] = useMutation(SET_LANGUAGE, {
    refetchQueries: homeAndMonthRefetch(year, month),
  })

  async function save(language: string) {
    await setLanguage({ variables: { language } })
  }

  return { loading, save }
}
