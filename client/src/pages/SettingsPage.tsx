import { useMutation, useQuery } from '@apollo/client'
import { useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { AppSidebar } from '../components/Home/shared/AppSidebar'
import { HomeDesktopToolbar } from '../components/Home/shared/HomeDesktopToolbar'
import { HomeMobileHeader } from '../components/Home/shared/HomeMobileHeader'
import { CurrencySetting } from '../components/Settings/CurrencySetting'
import { Modal } from '../components/ui/Modal'
import { QueryStatus } from '../components/ui/QueryStatus'
import { TransactionForm } from '../components/ui/TransactionForm'
import { CREATE_TRANSACTION, GET_HOME } from '../graphql/operations'
import { homeAndMonthRefetch } from '../lib/apolloRefetch'
import { graphqlErrorMessage } from '../lib/format'
import { pickFocusMonth } from '../lib/homePulse'
import { notifySuccess } from '../lib/notify'
import type { MonthListItem, TransactionInput } from '../lib/types'

type HomeData = {
  months: MonthListItem[]
  settings: { currency: string }
}

export function SettingsPage() {
  const { t } = useTranslation()
  const { data, loading, error } = useQuery<HomeData>(GET_HOME)
  const currency = data?.settings.currency ?? 'EUR'
  const focus = pickFocusMonth(data?.months ?? [])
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

  async function submitAdd(input: TransactionInput) {
    if (!focus) return
    try {
      setAddError(null)
      await createTransaction({
        variables: { monthId: focus.id, input },
      })
      notifySuccess({
        title: t('month.transactions.savedBannerTitle', { name: input.name }),
        hint:
          input.kind === 'TRANSFER'
            ? t('month.transactions.transferHint')
            : t('month.transactions.savedBannerHint'),
      })
    } catch (err) {
      setAddError(graphqlErrorMessage(err, t('errors.createTransaction')))
    }
  }

  return (
    <div className="app-signed-in flex min-h-svh w-full">
      <AppSidebar
        activeKey="settings"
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
          <h1 className="display text-[28px] font-bold leading-8 text-[var(--ink)]">
            {t('settings.title')}
          </h1>
          <QueryStatus
            loading={loading}
            hasData={Boolean(data)}
            error={Boolean(error)}
            actionError={addError}
          />
          <section className="flex flex-col gap-3 rounded-[18px] border border-[var(--line)] bg-[var(--panel)] p-5">
            <h2 className="text-[16px] font-bold text-[var(--ink)]">
              {t('common.fields.currency')}
            </h2>
            <CurrencySetting currency={currency} />
            <p className="text-[13px] leading-5 text-[var(--muted)]">
              {t('settings.later')}
            </p>
          </section>
        </main>
      </div>

      {focus ? (
        <Modal open={addOpen} onClose={() => addCloseRef.current()}>
          <TransactionForm
            year={focus.year}
            month={focus.month}
            monthLabel={focus.label}
            currency={currency}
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
