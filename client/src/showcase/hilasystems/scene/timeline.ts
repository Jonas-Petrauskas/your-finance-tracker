import { lerp, smoothstep } from './math'

/**
 * How far each part of the story is, from 0 to 1, at a scroll position.
 * Position 0 is the hero and 1 to 4 are the four steps.
 */
export function storyAt(position: number) {
  const sizes = smoothstep(1.45, 1.9, position) * (1 - smoothstep(2.3, 2.65, position))
  const cards = Math.max(
    1 - smoothstep(0.03, 0.3, position),
    smoothstep(2.5, 2.95, position) * (1 - smoothstep(3.2, 3.5, position)),
  )
  const packing = smoothstep(3.4, 3.95, position)
  // The finished vase from the hero is taken down, then printed again in step 1.
  const printed =
    position < 0.42 ? 1 - smoothstep(0.12, 0.42, position) : smoothstep(0.42, 1.3, position)
  const printing = smoothstep(0.3, 0.42, position) * (1 - smoothstep(1.3, 1.42, position))

  return { sizes, cards, packing, printed, printing }
}

/** Turns the on-screen centres of the hero and steps into a story position. */
export function positionFromCentres(centres: number[], line: number) {
  const last = centres.length - 1
  if (centres[0] >= line) return 0
  for (let i = 0; i < last; i++) {
    if (centres[i + 1] > line) return i + (line - centres[i]) / (centres[i + 1] - centres[i])
  }
  return last
}

/** Camera distance that keeps everything in the current part of the story in frame. */
export function cameraDistance(story: ReturnType<typeof storyAt>, aspect: number) {
  const halfView = 2 * Math.tan(Math.PI / 12)
  const width = 3.4 + Math.max(story.sizes * 1.35, story.cards * 0.75, story.packing * 0.75)
  const height = lerp(3.35, 3.55, story.cards) + story.printing * 0.5
  return Math.max(width / (halfView * aspect), height / halfView) + 0.9
}
