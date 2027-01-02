/** Invite form. This page is a concept, so submitting sends and stores nothing. */
export function setupInviteDialog() {
  const dialog = document.querySelector<HTMLDialogElement>('#invite')
  const form = dialog?.querySelector('form')
  const done = dialog?.querySelector<HTMLElement>('#inv-done')
  if (!dialog || !form || !done) return

  const showForm = (visible: boolean) => {
    form.style.display = visible ? '' : 'none'
    done.hidden = visible
  }

  document.querySelectorAll('[data-invite]').forEach((button) => {
    button.addEventListener('click', () => {
      showForm(true)
      dialog.showModal()
    })
  })

  dialog.querySelector('[data-close]')?.addEventListener('click', () => dialog.close())

  // Close on the backdrop only when the press also started there.
  let pressedBackdrop = false
  dialog.addEventListener('pointerdown', (event) => {
    pressedBackdrop = isOutside(dialog, event)
  })
  dialog.addEventListener('click', (event) => {
    if (pressedBackdrop && event.detail > 0 && isOutside(dialog, event)) dialog.close()
  })

  form.addEventListener('submit', (event) => {
    event.preventDefault()
    form.reset()
    showForm(false)
  })
}

function isOutside(dialog: HTMLDialogElement, { clientX, clientY }: MouseEvent) {
  const box = dialog.getBoundingClientRect()
  return clientX < box.left || clientX > box.right || clientY < box.top || clientY > box.bottom
}
