import { setupHeader } from './header'
import { setupInviteDialog } from './inviteDialog'
import { setupReveals } from './reveals'

setupHeader()
setupInviteDialog()
setupReveals()

const canvas = document.querySelector<HTMLCanvasElement>('#scene')

// The scene is the heaviest part, so the page is readable before it arrives.
if (canvas) {
  import('./scene/story')
    .then(({ startStory }) => startStory(canvas))
    .catch((error: unknown) => {
      console.warn('The 3D scene could not start', error)
      document.documentElement.classList.add('no-scene')
    })
}
