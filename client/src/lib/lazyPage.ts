import { lazy, type ComponentType } from 'react'

const RELOADED_KEY = 'finance.page.reloaded'

/**
 * A page file from before a deploy no longer exists, so an open tab cannot load
 * it. One reload gets the new version; a second failure goes to the error view.
 */
function reloadOnce(error: unknown): Promise<never> {
  try {
    if (window.sessionStorage.getItem(RELOADED_KEY)) throw error
    window.sessionStorage.setItem(RELOADED_KEY, '1')
  } catch {
    throw error
  }
  window.location.reload()
  return new Promise(() => {})
}

function clearReloaded() {
  try {
    window.sessionStorage.removeItem(RELOADED_KEY)
  } catch {
    // Without storage there is no reload to remember.
  }
}

export function lazyPage(load: () => Promise<ComponentType>) {
  return {
    Page: lazy(async () => {
      const component = await load().catch(reloadOnce)
      clearReloaded()
      return { default: component }
    }),
    /** Fetch the file early. A failure is left for the visit itself. */
    preload: () => void load().catch(() => {}),
  }
}
