import { useQuery } from '@apollo/client'
import { useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { SignedInShell } from '../components/Home/shared/SignedInShell'
import { AccountExportSetting } from '../components/Settings/AccountExportSetting'
import { AccountImportSetting } from '../components/Settings/AccountImportSetting'
import { AppearanceSetting } from '../components/Settings/AppearanceSetting'
import { CurrencySetting } from '../components/Settings/CurrencySetting'
import { LanguageSetting } from '../components/Settings/LanguageSetting'
import { Modal } from '../components/ui/Modal'
import { QueryStatus } from '../components/ui/QueryStatus'
import { TransactionForm } from '../components/ui/TransactionForm'
import { GET_HOME } from '../graphql/operations'
import { useAddMonthTransaction } from '../hooks/useAddMonthTransaction'
import { pickFocusMonth } from '../lib/homePulse'
import type { MonthListItem } from '../lib/types'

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
  const addCloseRef = useRef<() => void>(() => setAddOpen(false))
  const { saving, addError, submitAdd } = useAddMonthTransaction(focus)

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
          <AccountImportSetting
            months={data?.months ?? []}
            year={focus?.year}
            month={focus?.month}
          />
          <AccountExportSetting />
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
