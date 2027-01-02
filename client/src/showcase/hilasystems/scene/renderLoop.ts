/**
 * Draws every frame while the canvas is on screen. With reduced motion it draws
 * only after a scroll or resize, and passes `calm` so nothing moves by itself.
 */
export function startRenderLoop(
  canvas: HTMLCanvasElement,
  draw: (seconds: number, calm: boolean) => void,
) {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
  let onScreen = true
  let frame = 0
  let last = performance.now()

  const request = () => {
    if (!frame && onScreen) frame = requestAnimationFrame(tick)
  }
  const tick = (now: number) => {
    frame = 0
    const seconds = Math.min(0.05, (now - last) / 1000)
    last = now
    const calm = reducedMotion.matches
    draw(calm ? 0 : seconds, calm)
    if (!calm) request()
  }

  new IntersectionObserver((entries) => {
    onScreen = entries[entries.length - 1].isIntersecting
    request()
  }).observe(canvas)
  addEventListener('scroll', request, { passive: true })
  addEventListener('resize', request)
  reducedMotion.addEventListener('change', request)
  request()
}
