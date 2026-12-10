import { useAuth } from '@clerk/react'
import { useMutation } from '@apollo/client'
import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, Navigate } from 'react-router-dom'
import { HomeMonthsSection } from '../components/Home/sections/HomeMonthsSection'
import { HomePulseSection } from '../components/Home/sections/HomePulseSection'
import { AppSidebar } from '../components/Home/shared/AppSidebar'
import { DeleteMonthConfirm } from '../components/Home/shared/DeleteMonthConfirm'
import { HomeDesktopToolbar } from '../components/Home/shared/HomeDesktopToolbar'
import { HomeMobileHeader } from '../components/Home/shared/HomeMobileHeader'
import { HomePageHeading } from '../components/Home/shared/HomePageHeading'
import { LogSpendForm } from '../components/ui/LogSpendForm'
import { Modal } from '../components/ui/Modal'
import { QueryStatus } from '../components/ui/QueryStatus'
import { CREATE_ITEM, GET_HOME } from '../graphql/operations'
import { useHomeMonths } from '../hooks/useHomeMonths'
import { useHomePulse } from '../hooks/useHomePulse'
import { homeAndMonthRefetch } from '../lib/apolloRefetch'
import { graphqlErrorMessage } from '../lib/format'
import { notifySuccess } from '../lib/notify'
import {
  markSetupCompleted,
  readSetupProgress,
} from '../lib/setupProgress'
import type { ItemInput, MonthListItem } from '../lib/types'

function monthKey(month: MonthListItem) {
  return month.year * 12 + month.month
}

export function HomePage() {
  const { t, i18n } = useTranslation()
  const { userId } = useAuth()
  const {
    months,
    currency,
    loading,
    error,
    hasData,
    actionError,
    creating,
    addNextMonth,
    removeMonth,
    highlightedMonth,
  } = useHomeMonths()
  const pulseState = useHomePulse()
  const focus = pulseState.focus
  const [pendingDelete, setPendingDelete] = useState<MonthListItem | null>(null)
  const [logSpendOpen, setLogSpendOpen] = useState(false)
  const [logSpendError, setLogSpendError] = useState<string | null>(null)
  const setup = readSetupProgress(userId)

  useEffect(() => {
    if (!userId || setup.completed || !hasData) return
    const looksConfigured = months.some(
      (month) =>
        month.bankBalanceCents > 0 || month.summary.incomeCents > 0,
    )
    if (looksConfigured) markSetupCompleted(userId)
  }, [userId, setup.completed, hasData, months])

  const [createItem, { loading: loggingSpend }] = useMutation(CREATE_ITEM, {
    refetchQueries: focus
      ? homeAndMonthRefetch(focus.year, focus.month)
      : [{ query: GET_HOME }],
  })

  const nextMonth = useMemo(() => {
    if (!pendingDelete) return null
    const key = monthKey(pendingDelete)
    return (
      months
        .filter((month) => monthKey(month) > key)
        .sort((a, b) => monthKey(a) - monthKey(b))[0] ?? null
    )
  }, [months, pendingDelete])

  async function submitLogSpend(input: ItemInput) {
    if (!focus) return false
    try {
      setLogSpendError(null)
      await createItem({
        variables: { monthId: focus.id, input },
      })
      const monthName = new Intl.DateTimeFormat(i18n.language, {
        month: 'long',
      }).format(new Date(focus.year, focus.month - 1, 1))
      notifySuccess({
        title: t('month.itemForm.logSpendBannerTitle'),
        hint: t('month.itemForm.logSpendBannerHint', {
          name: input.name,
          month: monthName,
        }),
      })
      setLogSpendOpen(false)
      return true
    } catch (err) {
      setLogSpendError(graphqlErrorMessage(err, t('errors.createItem')))
      return false
    }
  }

  if (!loading && hasData && months.length === 0 && !setup.completed) {
    return <Navigate to="/setup" replace />
  }

  return (
    <div className="flex min-h-svh w-full bg-[var(--paper)] text-[var(--ink)]">
      <AppSidebar
        activeKey="months"
        focusLabel={focus?.label ?? null}
        focusYear={focus?.year ?? null}
        focusMonth={focus?.month ?? null}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <HomeMobileHeader currency={currency} />

        <main className="mx-auto flex w-full max-w-lg flex-1 flex-col gap-[18px] px-5 py-5 lg:max-w-none lg:gap-[22px] lg:px-9 lg:py-7">
          <HomeDesktopToolbar currency={currency} />

          <HomePageHeading
            creating={creating}
            onAddNextMonth={() => void addNextMonth()}
          />

          {!setup.completed ? (
            <div className="flex flex-col gap-3 rounded-2xl border border-[var(--brand-accent)] bg-[var(--brand-soft)] p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0 flex-1">
                <p className="text-[15px] font-semibold text-[var(--ink)]">
                  {t('setup.banner.title')}
                </p>
                <p className="mt-1 text-[13px] leading-[18px] text-[var(--muted)]">
                  {t('setup.banner.body')}
                </p>
              </div>
              <Link
                to="/setup"
                className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-xl bg-[var(--brand-accent)] px-4 text-[13px] font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--ink)] hover:text-[var(--panel)]"
              >
                {t('setup.banner.cta')}
              </Link>
            </div>
          ) : null}

          <QueryStatus
            loading={loading}
            hasData={hasData}
            error={error}
            actionError={actionError ?? logSpendError}
          />

          {pulseState.pulse || (hasData && pulseState.loading) ? (
            <HomePulseSection
              pulse={pulseState.pulse}
              currency={pulseState.currency}
              loading={!pulseState.pulse}
              onLogSpend={
                focus ? () => setLogSpendOpen(true) : undefined
              }
            />
          ) : null}

          <HomeMonthsSection
            months={months}
            currency={currency}
            hasData={hasData}
            highlightedYear={highlightedMonth?.year ?? null}
            highlightedMonth={highlightedMonth?.month ?? null}
            onDelete={setPendingDelete}
          />
        </main>
      </div>

      <DeleteMonthConfirm
        open={pendingDelete != null}
        month={pendingDelete}
        nextMonth={nextMonth}
        onCancel={() => setPendingDelete(null)}
        onConfirm={() => {
          const target = pendingDelete
          setPendingDelete(null)
          if (target) void removeMonth(target)
        }}
      />

      {focus ? (
        <Modal open={logSpendOpen} onClose={() => setLogSpendOpen(false)}>
          <LogSpendForm
            currency={pulseState.currency}
            year={focus.year}
            month={focus.month}
            submitting={loggingSpend}
            onCancel={() => setLogSpendOpen(false)}
            onSubmit={submitLogSpend}
          />
        </Modal>
      ) : null}
    </div>
  )
}
