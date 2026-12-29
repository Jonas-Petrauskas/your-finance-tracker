export const REDUCED_MOTION_MQ = '(prefers-reduced-motion: reduce)'

export function prefersReducedMotion() {
  return window.matchMedia(REDUCED_MOTION_MQ).matches
}
