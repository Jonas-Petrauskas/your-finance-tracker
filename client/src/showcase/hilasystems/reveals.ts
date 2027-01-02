/** Fades in each `[data-r]` element the first time it scrolls into view. */
export function setupReveals() {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('in')
        observer.unobserve(entry.target)
      }
    },
    { threshold: 0.15, rootMargin: '0px 0px -6% 0px' },
  )

  document.querySelectorAll('[data-r]').forEach((element) => observer.observe(element))
  // Elements are only hidden once this class is on, so they show without scripts.
  document.documentElement.classList.add('js')
}
