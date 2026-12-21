import { describe, expect, it } from 'vitest'
import { validateAppearance, validateLanguage } from './validators.js'

describe('validateAppearance', () => {
  it('accepts light, dark, and system', () => {
    expect(validateAppearance(' Light ')).toBe('light')
    expect(validateAppearance('dark')).toBe('dark')
    expect(validateAppearance('system')).toBe('system')
  })

  it('rejects an unknown appearance', () => {
    expect(() => validateAppearance('sepia')).toThrow(
      'Appearance must be light, dark, or system',
    )
  })
})

describe('validateLanguage', () => {
  it('accepts English', () => {
    expect(validateLanguage('EN')).toBe('en')
  })

  it('rejects a language outside this pass', () => {
    expect(() => validateLanguage('lt')).toThrow('Language must be English')
  })
})
