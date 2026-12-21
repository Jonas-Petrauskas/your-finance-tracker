export const STARTER_LABELS = ['Coffee', 'Lunch', 'Must Haves', 'Wants'] as const

export function validateLabelName(name: string) {
  const trimmed = name.trim().replace(/\s+/g, ' ')
  if (!trimmed) throw new Error('Label is required')
  if (trimmed.length > 32) throw new Error('Label must be 32 characters or fewer')
  return trimmed
}

export function validateOptionalLabelName(name: string | null | undefined) {
  if (name == null) return null
  const trimmed = name.trim()
  if (!trimmed) return null
  return validateLabelName(trimmed)
}
