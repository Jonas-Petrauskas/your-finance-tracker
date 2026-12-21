import { useQuery } from '@apollo/client'
import { useEffect } from 'react'
import i18n from '../i18n'
import { GET_HOME } from '../graphql/operations'
import { resolveAppearance } from '../lib/appearance'
import type { Settings } from '../lib/types'

type HomeSettings = {
  settings: Settings
}

export function useApplySignedSettings() {
  const { data } = useQuery<HomeSettings>(GET_HOME)
  const appearance = data?.settings.appearance ?? 'dark'
  const language = data?.settings.language ?? 'en'

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')

    function apply() {
      document.documentElement.dataset.signedAppearance = resolveAppearance(
        appearance,
        media.matches,
      )
    }

    apply()
    media.addEventListener('change', apply)
    return () => {
      media.removeEventListener('change', apply)
      delete document.documentElement.dataset.signedAppearance
    }
  }, [appearance])

  useEffect(() => {
    void i18n.changeLanguage(language || 'en')
    document.documentElement.lang = language || 'en'
  }, [language])
}
