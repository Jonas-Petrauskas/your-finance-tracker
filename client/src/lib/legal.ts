export type LegalDoc = 'privacy' | 'terms'

export type LegalSection = { heading: string; body: string[] }

/** Public address for questions and deletion requests. Set before launch. */
export const LEGAL_CONTACT_EMAIL = ''
