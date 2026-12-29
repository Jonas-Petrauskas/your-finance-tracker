import { lazyPage } from '../lib/lazyPage'

const home = lazyPage(() => import('./HomePage').then((m) => m.HomePage))
const month = lazyPage(() => import('./MonthPage').then((m) => m.MonthPage))
const settings = lazyPage(() => import('./SettingsPage').then((m) => m.SettingsPage))
const landing = lazyPage(() => import('./LandingPage').then((m) => m.LandingPage))
const privacy = lazyPage(() => import('./LegalPage').then((m) => m.PrivacyPage))
const terms = lazyPage(() => import('./LegalPage').then((m) => m.TermsPage))

export const HomePage = home.Page
export const MonthPage = month.Page
export const SettingsPage = settings.Page
export const LandingPage = landing.Page
export const PrivacyPage = privacy.Page
export const TermsPage = terms.Page

/** Start on the first page at once instead of waiting for sign-in to load. */
export function preloadFirstPage(path: string) {
  if (path === '/') landing.preload()
  else if (/^\/months\/./.test(path)) month.preload()
  else if (path.startsWith('/months')) home.preload()
  else if (path.startsWith('/settings')) settings.preload()
}

/** Once signed in, fetch the other pages while idle so they open at once. */
export function preloadSignedInPages() {
  home.preload()
  month.preload()
  settings.preload()
}
