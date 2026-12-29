import { HOME_PATH, type StreamPath } from './moneyStream'

type StreamDensity = { fibers: number; particles: number }

/** How a money stream is drawn: its path, and how much there is to see. */
export type StreamLook = {
  path: StreamPath
  /** Straight pieces per fiber. Long streams need more to stay smooth. */
  fiberSteps: number
  /** Particle size compared with Home. */
  particleSize: number
  /** Particles make way for the mouse. */
  followsPointer: boolean
  regular: StreamDensity
  /** Used on screens narrower than 768px. */
  compact: StreamDensity
}

export const HOME_LOOK: StreamLook = {
  path: HOME_PATH,
  fiberSteps: 72,
  particleSize: 1,
  followsPointer: false,
  regular: { fibers: 260, particles: 6000 },
  compact: { fibers: 130, particles: 1600 },
}

const LANDING_DENSITY = {
  regular: { fibers: 520, particles: 24000 },
  compact: { fibers: 240, particles: 5200 },
}

/** Landing page from 768px: one wide band across the screen. */
export const LANDING_WIDE_LOOK: StreamLook = {
  ...LANDING_DENSITY,
  path: {
    vertical: false,
    thickness: [0.44, 0.4],
    startCentre: 0.44,
    leftOffset: 0.07,
    outOffset: 0.32,
    leftBend: [0.12, 0.72],
    outBend: [0.3, 0.72],
    outFollows: true,
    bleed: 0.04,
  },
  fiberSteps: 130,
  particleSize: 1.35,
  followsPointer: true,
}

/** Landing page on phone: the stream runs down towards the headline. */
export const LANDING_PHONE_LOOK: StreamLook = {
  ...LANDING_DENSITY,
  path: {
    vertical: true,
    thickness: [0.28, 0.4],
    startCentre: 0.55,
    leftOffset: 0.41,
    outOffset: 0.51,
    leftBend: [0.12, 0.72],
    outBend: [0.2, 0.5],
    outFollows: true,
    bleed: 0.04,
  },
  fiberSteps: 130,
  particleSize: 1.1,
  followsPointer: false,
}
