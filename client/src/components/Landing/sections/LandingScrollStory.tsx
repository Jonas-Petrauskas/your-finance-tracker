import { useTranslation } from 'react-i18next'
import { useLandingScrollStory } from '../../../hooks/useLandingScrollStory'

const STORY_KEYS = ['week', 'add', 'bills', 'transactions', 'leftover'] as const

export function LandingScrollStory() {
  const { t } = useTranslation()
  const { sectionRef, activeIndex, reduced } = useLandingScrollStory()

  return (
    <section
      ref={sectionRef}
      className={`landing-story${reduced ? ' is-reduced' : ''}`}
    >
      <div className="landing-story-pin">
        {reduced ? null : (
          <ol className="landing-story-rail" aria-hidden="true">
            {STORY_KEYS.map((key, index) => (
              <li
                key={key}
                className={index === activeIndex ? 'is-active' : undefined}
              >
                {t(`landing.features.${key}`)}
              </li>
            ))}
          </ol>
        )}
        <ol className="landing-story-list">
          {STORY_KEYS.map((key, index) => {
            const state = reduced
              ? 'is-in'
              : index === activeIndex
                ? 'is-active'
                : index < activeIndex
                  ? 'is-past'
                  : 'is-next'
            return (
              <li key={key} className={`landing-story-item ${state}`}>
                <h2>{t(`landing.story.${key}.title`)}</h2>
                <p>{t(`landing.story.${key}.body`)}</p>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
