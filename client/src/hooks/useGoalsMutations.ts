import { useMutation } from '@apollo/client'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
  CREATE_GOAL,
  DELETE_GOAL,
  UPDATE_GOAL,
} from '../graphql/operations'
import { homeAndMonthRefetch } from '../lib/apolloRefetch'
import { graphqlErrorMessage } from '../lib/format'
import type { GoalInput } from '../lib/types'

export function useGoalsMutations(year?: number, month?: number) {
  const { t } = useTranslation()
  const [formError, setFormError] = useState<string | null>(null)
  const refetch = homeAndMonthRefetch(year, month)

  const [createGoal, { loading: creating }] = useMutation(CREATE_GOAL, {
    refetchQueries: refetch,
  })
  const [updateGoal, { loading: updating }] = useMutation(UPDATE_GOAL, {
    refetchQueries: refetch,
  })
  const [deleteGoal] = useMutation(DELETE_GOAL, { refetchQueries: refetch })

  async function create(input: GoalInput) {
    try {
      setFormError(null)
      await createGoal({ variables: { input } })
      return true
    } catch (err) {
      setFormError(graphqlErrorMessage(err, t('errors.createGoal')))
      return false
    }
  }

  async function update(id: string, input: GoalInput) {
    try {
      setFormError(null)
      await updateGoal({ variables: { id, input } })
      return true
    } catch (err) {
      setFormError(graphqlErrorMessage(err, t('errors.updateGoal')))
      return false
    }
  }

  async function remove(id: string) {
    try {
      setFormError(null)
      await deleteGoal({ variables: { id } })
      return true
    } catch (err) {
      setFormError(graphqlErrorMessage(err, t('errors.deleteGoal')))
      return false
    }
  }

  return { formError, creating, updating, create, update, remove }
}
