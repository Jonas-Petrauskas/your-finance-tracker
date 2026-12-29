import { HOME_PATH, type StreamGaps, type StreamPath } from './moneyStream'

type StreamDensity = { fibers: number; particles: number }

/** How a money stream is drawn: its path, and how much there is to see. */
export type StreamLook = {
  path: StreamPath
  /** Openings for text. Home has none. */
  gaps?: StreamGaps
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

const LANDING_LOOK = {
  fiberSteps: 200,
  followsPointer: true,
  regular: { fibers: 350, particles: 14800 },
  compact: { fibers: 180, particles: 3200 },
}

/** Landing page from 768px. */
export const LANDING_WIDE_LOOK: StreamLook & { gaps: StreamGaps } = {
  ...LANDING_LOOK,
  path: {
    thickness: [0.42, 0.46],
    startCentre: 0.55,
    leftOffset: 0.13,
    outOffset: 0.455,
    leftBend: [0.12, 0.72],
    outBend: [0.34, 0.74],
    outFollows: true,
    bleed: 0.02,
  },
  gaps: {
    in: { at: 0.15, halfWidth: 130, halfHeight: 34 },
    left: { at: 0.8, halfWidth: 144, halfHeight: 34 },
    out: { at: 0.84, halfWidth: 129, halfHeight: 34 },
  },
  particleSize: 1.35,
}

/** Landing page on phone: the stream splits earlier to leave room for text. */
export const LANDING_PHONE_LOOK: StreamLook & { gaps: StreamGaps } = {
  ...LANDING_LOOK,
  path: {
    thickness: [0.44, 0.46],
    startCentre: 0.52,
    leftOffset: 0.13,
    outOffset: 0.445,
    leftBend: [0.12, 0.72],
    outBend: [0.28, 0.64],
    outFollows: true,
    bleed: 0.02,
  },
  gaps: {
    in: { at: 0.2, halfWidth: 64, halfHeight: 20 },
    left: { at: 0.74, halfWidth: 72, halfHeight: 20 },
    out: { at: 0.79, halfWidth: 63, halfHeight: 20 },
  },
  particleSize: 1.1,
}
