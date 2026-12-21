import { useMutation } from '@apollo/client'
import { useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { HomeMonthsSection } from '../components/Home/sections/HomeMonthsSection'
import { HomeSquares } from '../components/Home/sections/HomeSquares'
import { HomeWeekCheck } from '../components/Home/sections/HomeWeekCheck'
import { WeekPulseSkeleton } from '../components/Home/sections/WeekPulseSkeleton'
import { AddNextMonthButton } from '../components/Home/shared/AddNextMonthButton'
import { AppSidebar } from '../components/Home/shared/AppSidebar'
import { DeleteMonthConfirm } from '../components/Home/shared/DeleteMonthConfirm'
import { HomeDesktopToolbar } from '../components/Home/shared/HomeDesktopToolbar'
import { HomeMobileHeader } from '../components/Home/shared/HomeMobileHeader'
import { Modal } from '../components/ui/Modal'
import { QueryStatus } from '../components/ui/QueryStatus'
import { TransactionForm } from '../components/ui/TransactionForm'
import { CREATE_TRANSACTION, GET_HOME } from '../graphql/operations'
import { useHomeMonths } from '../hooks/useHomeMonths'
import { useHomePulse } from '../hooks/useHomePulse'
import { homeAndMonthRefetch } from '../lib/apolloRefetch'
import { graphqlErrorMessage } from '../lib/format'
import { notifySuccess } from '../lib/notify'
import type { MonthListItem, TransactionInput } from '../lib/types'

function monthKey(month: MonthListItem) {
  return month.year * 12 + month.month
}

export function HomePage() {
  const { t, i18n } = useTranslation()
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
  const [addOpen, setAddOpen] = useState(false)
  const [addError, setAddError] = useState<string | null>(null)
  const addCloseRef = useRef<() => void>(() => setAddOpen(false))

  const [createTransaction, { loading: saving }] = useMutation(
    CREATE_TRANSACTION,
    {
      refetchQueries: focus
        ? homeAndMonthRefetch(focus.year, focus.month)
        : [{ query: GET_HOME }],
    },
  )

  const nextMonth = useMemo(() => {
    if (!pendingDelete) return null
    const key = monthKey(pendingDelete)
    return (
      months
        .filter((month) => monthKey(month) > key)
        .sort((a, b) => monthKey(a) - monthKey(b))[0] ?? null
    )
  }, [months, pendingDelete])

  async function submitAdd(input: TransactionInput) {
    if (!focus) return
    try {
      setAddError(null)
      await createTransaction({
        variables: { monthId: focus.id, input },
      })
      const monthName = new Intl.DateTimeFormat(i18n.language, {
        month: 'long',
      }).format(new Date(focus.year, focus.month - 1, 1))
      notifySuccess({
        title: t('month.transactions.savedBannerTitle', {
          defaultValue: t('month.itemForm.logSpendBannerTitle'),
        }),
        hint:
          input.kind === 'TRANSFER'
            ? t('month.transactions.transferHint')
            : t('month.itemForm.logSpendBannerHint', {
                name: input.name,
                month: monthName,
              }),
      })
    } catch (err) {
      setAddError(graphqlErrorMessage(err, t('errors.createTransaction')))
    }
  }

  return (
    <div className="app-signed-in flex min-h-svh w-full">
      <AppSidebar
        activeKey="months"
        focusLabel={focus?.label ?? null}
        focusYear={focus?.year ?? null}
        focusMonth={focus?.month ?? null}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <HomeMobileHeader
          currency={currency}
          onAdd={focus ? () => setAddOpen(true) : undefined}
        />

        <main className="mx-auto flex w-full max-w-lg flex-1 flex-col gap-[18px] px-5 py-5 lg:max-w-none lg:gap-[22px] lg:px-9 lg:py-7">
          <HomeDesktopToolbar
            currency={currency}
            onAdd={focus ? () => setAddOpen(true) : undefined}
          />

          <QueryStatus
            loading={loading}
            hasData={hasData}
            error={error}
            actionError={actionError ?? addError}
          />

          {pulseState.pulse || (hasData && pulseState.loading) ? (
            pulseState.pulse ? (
              <>
                <HomeWeekCheck
                  pulse={pulseState.pulse}
                  currency={pulseState.currency}
                />
                <HomeSquares
                  pulse={pulseState.pulse}
                  currency={pulseState.currency}
                  items={pulseState.items}
                  transactions={pulseState.transactions}
                />
              </>
            ) : (
              <WeekPulseSkeleton />
            )
          ) : null}

          <div className="flex justify-start">
            <AddNextMonthButton
              creating={creating}
              onClick={() => void addNextMonth()}
            />
          </div>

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
        <Modal open={addOpen} onClose={() => addCloseRef.current()}>
          <TransactionForm
            year={focus.year}
            month={focus.month}
            monthLabel={focus.label}
            currency={pulseState.currency}
            submitting={saving}
            onCancel={() => setAddOpen(false)}
            onBindClose={(requestClose) => {
              addCloseRef.current = requestClose
            }}
            onSubmit={submitAdd}
          />
        </Modal>
      ) : null}
    </div>
  )
}
