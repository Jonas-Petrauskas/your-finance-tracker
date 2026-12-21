import { useMutation } from '@apollo/client'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
  DELETE_CATEGORY_BUDGET,
  SET_MONTH_CAP,
  UPSERT_CATEGORY_BUDGET,
} from '../graphql/operations'
import { homeAndMonthRefetch } from '../lib/apolloRefetch'
import { graphqlErrorMessage } from '../lib/format'
import type { Category } from '../lib/types'

export function useBudgetMutations(year: number, month: number) {
  const { t } = useTranslation()
  const [formError, setFormError] = useState<string | null>(null)
  const refetch = homeAndMonthRefetch(year, month)

  const [setMonthCap, { loading: savingMonthCap }] = useMutation(SET_MONTH_CAP, {
    refetchQueries: refetch,
  })
  const [upsertCategoryBudget, { loading: savingCategory }] = useMutation(
    UPSERT_CATEGORY_BUDGET,
    { refetchQueries: refetch },
  )
  const [deleteCategoryBudget] = useMutation(DELETE_CATEGORY_BUDGET, {
    refetchQueries: refetch,
  })

  async function saveMonthCap(monthId: string, amountCents: number | null) {
    try {
      setFormError(null)
      await setMonthCap({ variables: { monthId, amountCents } })
      return true
    } catch (err) {
      setFormError(graphqlErrorMessage(err, t('errors.saveBudget')))
      return false
    }
  }

  async function saveCategoryCap(
    monthId: string,
    category: Category,
    amountCents: number,
  ) {
    try {
      setFormError(null)
      await upsertCategoryBudget({
        variables: { monthId, category, amountCents },
      })
      return true
    } catch (err) {
      setFormError(graphqlErrorMessage(err, t('errors.saveBudget')))
      return false
    }
  }

  async function removeCategoryCap(id: string) {
    try {
      setFormError(null)
      await deleteCategoryBudget({ variables: { id } })
      return true
    } catch (err) {
      setFormError(graphqlErrorMessage(err, t('errors.deleteBudget')))
      return false
    }
  }

  return {
    formError,
    saving: savingMonthCap || savingCategory,
    saveMonthCap,
    saveCategoryCap,
    removeCategoryCap,
  }
}
