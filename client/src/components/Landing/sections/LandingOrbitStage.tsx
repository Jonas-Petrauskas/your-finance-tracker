import { useTranslation } from 'react-i18next'
import { LandingSignIn } from '../LandingSignIn'

const FEATURES = [
  { key: 'week', angle: '-90deg', color: '#c7bba6' },
  { key: 'add', angle: '-18deg', color: '#8fbf9a' },
  { key: 'bills', angle: '54deg', color: '#c4a574' },
  { key: 'transactions', angle: '126deg', color: '#f4f1ea' },
  { key: 'leftover', angle: '198deg', color: '#c8cec4' },
] as const

export function LandingOrbitStage() {
  const { t } = useTranslation()

  return (
    <section className="landing-orbit">
      <header className="landing-orbit-bar">
        <p className="landing-orbit-brand">{t('landing.brand')}</p>
        <LandingSignIn />
      </header>

      <div className="landing-orbit-stage">
        <div className="landing-orbit-ring">
          {FEATURES.map(({ key, angle, color }, index) => (
            <div
              key={key}
              className="landing-orbit-item"
              style={{
                ['--a' as string]: angle,
                ['--orbit-delay' as string]: `${index * 0.18}s`,
                color,
              }}
            >
              <span className="landing-orbit-chip">{t(`landing.features.${key}`)}</span>
            </div>
          ))}
        </div>
        <div className="landing-orbit-center">
          <p className="landing-orbit-name">{t('landing.brand')}</p>
          <p className="landing-orbit-line">{t('landing.line')}</p>
        </div>
      </div>
    </section>
  )
}
