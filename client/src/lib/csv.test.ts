import { describe, expect, it } from 'vitest'
import { parseCsv } from './csv'

describe('parseCsv', () => {
  it('reads quoted commas and escaped quotes', () => {
    expect(parseCsv('name,notes\n"Coffee, large","He said ""hi"""\n')).toEqual([
      ['name', 'notes'],
      ['Coffee, large', 'He said "hi"'],
    ])
  })
})
