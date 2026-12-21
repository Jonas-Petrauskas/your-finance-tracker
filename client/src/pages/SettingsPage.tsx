import { useMutation, useQuery } from '@apollo/client'
import { useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { SignedInShell } from '../components/Home/shared/SignedInShell'
import { AccountFilesSetting } from '../components/Settings/AccountFilesSetting'
import { AppearanceSetting } from '../components/Settings/AppearanceSetting'
import { CurrencySetting } from '../components/Settings/CurrencySetting'
import { LanguageSetting } from '../components/Settings/LanguageSetting'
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
  settings: { currency: string; appearance: string; language: string }
}

export function SettingsPage() {
  const { t } = useTranslation()
  const { data, loading, error } = useQuery<HomeData>(GET_HOME)
  const currency = data?.settings.currency ?? 'EUR'
  const appearance = data?.settings.appearance ?? 'dark'
  const language = data?.settings.language ?? 'en'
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
      throw err
    }
  }

  return (
    <SignedInShell
      activeKey="settings"
      focusLabel={focus?.label ?? null}
      focusYear={focus?.year ?? null}
      focusMonth={focus?.month ?? null}
      focusReady={Boolean(data)}
      onAdd={focus ? () => setAddOpen(true) : undefined}
    >
        <main className="mx-auto flex w-full max-w-lg flex-1 flex-col gap-[18px] px-5 py-5 lg:max-w-none lg:gap-[22px] lg:px-9 lg:py-7">
          <h1 className="display text-[28px] font-bold leading-8 text-[var(--ink)]">
            {t('settings.title')}
          </h1>
          <QueryStatus
            loading={loading}
            hasData={Boolean(data)}
            error={Boolean(error)}
          />
          <section className="flex flex-col gap-5 rounded-[18px] border border-[var(--line)] bg-[var(--panel)] p-5">
            <div className="flex flex-col gap-3">
              <h2 className="text-[16px] font-bold text-[var(--ink)]">
                {t('common.fields.currency')}
              </h2>
              <CurrencySetting
                currency={currency}
                year={focus?.year}
                month={focus?.month}
              />
            </div>
            <div className="flex flex-col gap-3">
              <h2 className="text-[16px] font-bold text-[var(--ink)]">
                {t('settings.appearance.label')}
              </h2>
              <AppearanceSetting
                appearance={appearance}
                year={focus?.year}
                month={focus?.month}
              />
            </div>
            <div className="flex flex-col gap-3">
              <h2 className="text-[16px] font-bold text-[var(--ink)]">
                {t('settings.language.label')}
              </h2>
              <LanguageSetting
                language={language}
                year={focus?.year}
                month={focus?.month}
              />
            </div>
          </section>
          <AccountFilesSetting
            months={data?.months ?? []}
            year={focus?.year}
            month={focus?.month}
          />
        </main>

      {focus ? (
        <Modal open={addOpen} onClose={() => addCloseRef.current()}>
          <TransactionForm
            year={focus.year}
            month={focus.month}
            monthLabel={focus.label}
            currency={currency}
            submitting={saving}
            submitError={addError}
            onCancel={() => setAddOpen(false)}
            onBindClose={(requestClose) => {
              addCloseRef.current = requestClose
            }}
            onSubmit={submitAdd}
          />
        </Modal>
      ) : null}
    </SignedInShell>
  )
}
