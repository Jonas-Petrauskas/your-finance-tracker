import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { LandingSignIn } from '../components/Landing/LandingSignIn'
import { LandingFacts } from '../components/Landing/sections/LandingFacts'
import { LandingIntro } from '../components/Landing/sections/LandingIntro'
import { LandingLegal } from '../components/Landing/sections/LandingLegal'
import { BrandLogo } from '../components/ui/BrandLogo'
import { MoneyStream } from '../components/ui/MoneyStream'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { PHONE_MQ } from '../lib/breakpoints'
import { LANDING_EXAMPLE, LANDING_FACTS } from '../lib/landingExample'
import {
  moneyStreamShape,
  streamGapPoint,
  type StreamFact,
} from '../lib/moneyStream'
import { LANDING_PHONE_LOOK, LANDING_WIDE_LOOK } from '../lib/streamLooks'

export function LandingPage() {
  const { t } = useTranslation()
  const phone = useMediaQuery(PHONE_MQ)
  const [active, setActive] = useState<StreamFact | null>(null)
  const { incomeCents, expenseCents, currency } = LANDING_EXAMPLE
  const look = phone ? LANDING_PHONE_LOOK : LANDING_WIDE_LOOK
  const shape = moneyStreamShape(incomeCents, expenseCents, look.path)

  return (
    <main className="landing-page">
      <div className="landing-panel">
        <BrandLogo label={t('landing.brand')} className="landing-logo" />
        <LandingIntro />
        <div className="landing-actions">
          <LandingSignIn />
        </div>
        <div className="landing-stage">
          <MoneyStream
            key={phone ? 'phone' : 'wide'}
            className="landing-stream"
            look={look}
            incomeCents={incomeCents}
            expenseCents={expenseCents}
            dimmed={false}
            active={active}
            label={t('landing.streamAria')}
          />
          <LandingFacts
            currency={currency}
            facts={LANDING_FACTS.map((fact) => ({
              ...fact,
              label: t(`landing.facts.${fact.id}`),
              point: streamGapPoint(shape, look.path, fact.id, look.gaps[fact.id].at),
            }))}
            onActiveChange={setActive}
          />
        </div>
        <LandingLegal />
      </div>
    </main>
  )
}
