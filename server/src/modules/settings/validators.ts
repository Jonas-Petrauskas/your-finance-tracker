const APPEARANCES = new Set(['light', 'dark', 'system'])
const LANGUAGES = new Set(['en'])

export function validateAppearance(value: string) {
  const appearance = value.trim().toLowerCase()
  if (!APPEARANCES.has(appearance)) {
    throw new Error('Appearance must be light, dark, or system')
  }
  return appearance
}

export function validateLanguage(value: string) {
  const language = value.trim().toLowerCase()
  if (!LANGUAGES.has(language)) {
    throw new Error('Language must be English')
  }
  return language
}
