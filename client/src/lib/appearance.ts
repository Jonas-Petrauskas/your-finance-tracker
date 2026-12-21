export const APPEARANCES = ['dark', 'light', 'system'] as const
export type Appearance = (typeof APPEARANCES)[number]
export type ResolvedAppearance = 'dark' | 'light'

export function isAppearance(value: string): value is Appearance {
  return APPEARANCES.includes(value as Appearance)
}

export function resolveAppearance(
  appearance: string,
  prefersDark: boolean,
): ResolvedAppearance {
  if (appearance === 'light') return 'light'
  if (appearance === 'system') return prefersDark ? 'dark' : 'light'
  return 'dark'
}
