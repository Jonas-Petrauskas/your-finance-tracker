import { useMutation } from '@apollo/client'
import {
  SET_APPEARANCE,
  SET_CURRENCY,
  SET_LANGUAGE,
} from '../graphql/operations'
import { homeAndMonthRefetch } from '../lib/apolloRefetch'
import type { Settings } from '../lib/types'

const MUTATIONS = {
  currency: SET_CURRENCY,
  appearance: SET_APPEARANCE,
  language: SET_LANGUAGE,
}

export function useSaveSetting(
  key: keyof Settings,
  year?: number,
  month?: number,
) {
  const [mutate, { loading }] = useMutation(MUTATIONS[key], {
    refetchQueries: homeAndMonthRefetch(year, month),
  })

  async function save(value: string) {
    await mutate({ variables: { [key]: value } })
  }

  return { loading, save }
}
