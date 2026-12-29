import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { LandingSignIn } from '../components/Landing/LandingSignIn'
import { LandingFacts } from '../components/Landing/sections/LandingFacts'
import { LandingIntro } from '../components/Landing/sections/LandingIntro'
import { BrandLogo } from '../components/ui/BrandLogo'
import { MoneyStream } from '../components/ui/MoneyStream'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { PHONE_MQ } from '../lib/breakpoints'
import { formatMoney } from '../lib/format'
import { LANDING_EXAMPLE, LANDING_FACTS } from '../lib/landingExample'
import type { StreamFact } from '../lib/moneyStream'
import { LANDING_PHONE_LOOK, LANDING_WIDE_LOOK } from '../lib/streamLooks'

export function LandingPage() {
  const { t } = useTranslation()
  const phone = useMediaQuery(PHONE_MQ)
  const [active, setActive] = useState<StreamFact | null>(null)
  const { incomeCents, expenseCents, currency } = LANDING_EXAMPLE

  return (
    <main className="landing-page">
      <MoneyStream
        key={phone ? 'phone' : 'wide'}
        className="landing-stream"
        look={phone ? LANDING_PHONE_LOOK : LANDING_WIDE_LOOK}
        incomeCents={incomeCents}
        expenseCents={expenseCents}
        dimmed={false}
        active={active}
        label={t('landing.streamAria')}
      />
      <BrandLogo label={t('landing.brand')} className="landing-logo" />
      <LandingFacts
        facts={LANDING_FACTS.map(({ id, amountCents }) => ({
          id,
          label: t(`landing.facts.${id}`),
          value: formatMoney(amountCents, currency),
        }))}
        onActiveChange={setActive}
      />
      <LandingIntro actions={<LandingSignIn />} />
    </main>
  )
}
