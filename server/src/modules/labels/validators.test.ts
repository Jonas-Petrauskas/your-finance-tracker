import { describe, expect, it } from 'vitest'
import {
  validateLabelName,
  validateOptionalLabelName,
} from './validators.js'

describe('validateLabelName', () => {
  it('trims and collapses spaces', () => {
    expect(validateLabelName('  Must   Haves  ')).toBe('Must Haves')
  })

  it('rejects empty and long names', () => {
    expect(() => validateLabelName('   ')).toThrow(/required/)
    expect(() => validateLabelName('x'.repeat(33))).toThrow(/32/)
  })
})

describe('validateOptionalLabelName', () => {
  it('treats blank as no label', () => {
    expect(validateOptionalLabelName(null)).toBeNull()
    expect(validateOptionalLabelName('  ')).toBeNull()
  })

  it('keeps a starter label', () => {
    expect(validateOptionalLabelName('Coffee')).toBe('Coffee')
  })
})
