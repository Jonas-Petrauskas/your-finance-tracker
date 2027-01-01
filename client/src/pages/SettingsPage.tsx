import { useQuery } from '@apollo/client'
import { useTranslation } from 'react-i18next'
import { useSignedInChrome } from '../hooks/useSignedInChrome'
import { AccountExportSetting } from '../components/Settings/AccountExportSetting'
import { AccountImportSetting } from '../components/Settings/AccountImportSetting'
import { AppearanceSetting } from '../components/Settings/AppearanceSetting'
import { CurrencySetting } from '../components/Settings/CurrencySetting'
import { LanguageSetting } from '../components/Settings/LanguageSetting'
import { QueryStatus } from '../components/ui/QueryStatus'
import { GET_HOME } from '../graphql/operations'
import { pickFocusMonth } from '../lib/homePulse'
import type { HomeData } from '../lib/types'

export function SettingsPage() {
  const { t } = useTranslation()
  const { data, loading, error } = useQuery<HomeData>(GET_HOME)
  const currency = data?.settings.currency ?? 'EUR'
  const appearance = data?.settings.appearance ?? 'dark'
  const language = data?.settings.language ?? 'en'
  const focus = pickFocusMonth(data?.months ?? [])
  useSignedInChrome({
    focusYear: focus?.year ?? null,
    focusMonth: focus?.month ?? null,
    focusReady: Boolean(data),
  })

  return (
    <>
        <main className="flex w-full min-w-0 flex-1 flex-col gap-[18px] px-5 pt-1 pb-4 md:gap-[22px] md:px-9 md:pb-7">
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
    </>
  )
}
