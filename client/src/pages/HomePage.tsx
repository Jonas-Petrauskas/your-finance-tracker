import { useTranslation } from 'react-i18next'
import { HomeMonthsSection } from '../components/Home/sections/HomeMonthsSection'
import { HomePulseSection } from '../components/Home/sections/HomePulseSection'
import { AppSidebar } from '../components/Home/shared/AppSidebar'
import { HomeDesktopToolbar } from '../components/Home/shared/HomeDesktopToolbar'
import { HomeMobileHeader } from '../components/Home/shared/HomeMobileHeader'
import { HomePageHeading } from '../components/Home/shared/HomePageHeading'
import { MonthsAddedBanner } from '../components/Home/shared/MonthsAddedBanner'
import { MonthsDeletedBanner } from '../components/Home/shared/MonthsDeletedBanner'
import { ConfirmDialog } from '../components/ui/ConfirmDialog'
import { QueryStatus } from '../components/ui/QueryStatus'
import { useConfirmDialog } from '../hooks/useConfirmDialog'
import { useHomeMonths } from '../hooks/useHomeMonths'
import { useHomePulse } from '../hooks/useHomePulse'

export function HomePage() {
  const { t } = useTranslation()
  const { requestConfirm, confirmProps } = useConfirmDialog()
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
    monthAddedNotice,
    monthDeletedNotice,
  } = useHomeMonths()
  const pulseState = useHomePulse()
  const focus = pulseState.focus

  return (
    <div className="flex min-h-svh w-full bg-[#f7f6ef] text-[#202a20]">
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

          {monthAddedNotice ? (
            <MonthsAddedBanner notice={monthAddedNotice} />
          ) : monthDeletedNotice ? (
            <MonthsDeletedBanner notice={monthDeletedNotice} />
          ) : null}

          <QueryStatus
            loading={loading}
            hasData={hasData}
            error={error}
            actionError={actionError}
          />

          {pulseState.pulse ? (
            <HomePulseSection
              pulse={pulseState.pulse}
              currency={pulseState.currency}
            />
          ) : null}

          <HomeMonthsSection
            months={months}
            currency={currency}
            hasData={hasData}
            highlightedYear={monthAddedNotice?.year ?? null}
            highlightedMonth={monthAddedNotice?.month ?? null}
            onDelete={(month) => {
              void (async () => {
                const ok = await requestConfirm(
                  t('home.confirmDeleteMonth', { label: month.label }),
                )
                if (ok) await removeMonth(month)
              })()
            }}
          />
        </main>
      </div>

      <ConfirmDialog {...confirmProps} />
    </div>
  )
}
