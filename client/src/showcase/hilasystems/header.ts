/** Phone menu, and the line under the header once the page has scrolled. */
export function setupHeader() {
  const header = document.querySelector<HTMLElement>('.top')
  const button = document.querySelector<HTMLButtonElement>('.menu')
  const sheet = document.querySelector<HTMLElement>('.sheet')
  if (!header || !button || !sheet) return

  const isOpen = () => sheet.classList.contains('open')
  const setOpen = (open: boolean) => {
    sheet.classList.toggle('open', open)
    button.setAttribute('aria-expanded', String(open))
  }

  button.addEventListener('click', () => setOpen(!isOpen()))
  sheet.addEventListener('click', (event) => {
    if ((event.target as Element).closest('a')) setOpen(false)
  })
  addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !isOpen()) return
    setOpen(false)
    button.focus()
  })

  const markScrolled = () => header.classList.toggle('scrolled', scrollY > 8)
  addEventListener('scroll', markScrolled, { passive: true })
  markScrolled()
}
