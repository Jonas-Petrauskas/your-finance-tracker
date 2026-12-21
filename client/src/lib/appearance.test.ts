import { describe, expect, it } from 'vitest'
import { resolveAppearance } from './appearance'

describe('resolveAppearance', () => {
  it('defaults unknown values to dark', () => {
    expect(resolveAppearance('sepia', false)).toBe('dark')
  })

  it('follows the system preference', () => {
    expect(resolveAppearance('system', true)).toBe('dark')
    expect(resolveAppearance('system', false)).toBe('light')
  })

  it('keeps an explicit light or dark choice', () => {
    expect(resolveAppearance('light', true)).toBe('light')
    expect(resolveAppearance('dark', false)).toBe('dark')
  })
})
