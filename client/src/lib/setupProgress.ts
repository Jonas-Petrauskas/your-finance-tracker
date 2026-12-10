const VERSION = 'v1'

export type SetupProgress = {
  step: 'payday' | 'cash' | 'done'
  paydayDay: number | null
  paydayAmountCents: number | null
  cashCents: number | null
  completed: boolean
}

const emptyProgress = (): SetupProgress => ({
  step: 'payday',
  paydayDay: null,
  paydayAmountCents: null,
  cashCents: null,
  completed: false,
})

function storageKey(userId: string) {
  return `setup:${VERSION}:${userId}`
}

export function readSetupProgress(userId: string | null | undefined): SetupProgress {
  if (!userId || typeof window === 'undefined') return emptyProgress()
  try {
    const raw = window.localStorage.getItem(storageKey(userId))
    if (!raw) return emptyProgress()
    const parsed = JSON.parse(raw) as Partial<SetupProgress>
    return {
      ...emptyProgress(),
      ...parsed,
      completed: Boolean(parsed.completed),
    }
  } catch {
    return emptyProgress()
  }
}

export function writeSetupProgress(
  userId: string,
  progress: SetupProgress,
): void {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(storageKey(userId), JSON.stringify(progress))
}

export function markSetupCompleted(userId: string): void {
  const current = readSetupProgress(userId)
  writeSetupProgress(userId, {
    ...current,
    step: 'done',
    completed: true,
  })
}
