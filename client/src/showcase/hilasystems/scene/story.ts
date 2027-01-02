import { Plane, Vector3 } from 'three'
import { clamp, lerp, smoothstep } from './math'
import {
  createInvoice,
  createListingCard,
  createSizeLabel,
  type ListingCard,
  type Paper,
} from './paper'
import { createBox, createPrintHead } from './props'
import { startRenderLoop } from './renderLoop'
import { createStage } from './stage'
import { cameraDistance, positionFromCentres, storyAt } from './timeline'
import { createVase } from './vase'
import { VASE } from './vaseShape'

const LISTINGS: ListingCard[] = [
  { marketplace: 'Etsy', title: 'Spiral vase for dried flowers, ribbed decor', ready: true },
  { marketplace: 'Shopify', title: 'The Spiral Vase in matte terracotta', ready: true },
  { marketplace: 'eBay', title: 'Ribbed spiral vase, 18 cm', ready: false },
  { marketplace: 'Amazon', title: 'Modern ribbed vase, 18 cm', ready: false },
]

const SIZES = [
  { name: 'Small', detail: '12 cm, €29', x: -1.32 },
  { name: 'Medium', detail: '18 cm, €34', x: -0.02 },
  { name: 'Large', detail: '26 cm, €45', x: 1.42 },
]

/** Runs the scroll story: cards, printing, sizes, cards again, then packing. */
export async function startStory(canvas: HTMLCanvasElement) {
  const { renderer, scene, camera } = createStage(canvas)
  await loadCardFont()

  const vase = createVase(216)
  const printLine = new Plane(new Vector3(0, -1, 0), 9)
  vase.material.clippingPlanes = [printLine]
  vase.material.clipShadows = true
  const small = createVase(144)
  const large = createVase(144)
  const printHead = createPrintHead()
  const cards = LISTINGS.map(createListingCard)
  const labels = SIZES.map(({ name, detail }) => createSizeLabel(name, detail))
  const { box, flaps } = createBox()
  const invoice = createInvoice()
  scene.add(vase, small, large, printHead, ...cards, ...labels, box, invoice)

  const parts = Array.from(document.querySelectorAll('[data-p]'))
  const bars = Array.from(document.querySelectorAll<HTMLElement>('.no span'))
  const pointer = trackPointer()
  const view = { x: 0, y: 0 }
  let position = 0
  let spin = 0
  let width = 0
  let height = 0

  startRenderLoop(canvas, (seconds, calm) => {
    if (canvas.clientWidth !== width || canvas.clientHeight !== height) {
      width = canvas.clientWidth
      height = canvas.clientHeight
      renderer.setSize(width, height, false)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
    }

    const target = readPosition(parts)
    position = calm ? target : lerp(position, target, 1 - Math.exp(-seconds * 9))
    spin += seconds * 0.28
    if (!calm) {
      const follow = 1 - Math.exp(-seconds * 3)
      view.x = lerp(view.x, pointer.x, follow)
      view.y = lerp(view.y, pointer.y, follow)
    }
    bars.forEach((bar, i) => {
      bar.style.setProperty('--f', String(calm ? 1 : smoothstep(i + 0.45, i + 1, position)))
    })

    const story = storyAt(position)
    placeVase(story)
    placeSizes(story.sizes)
    placeCards(story.cards)
    placePacking(story.packing)

    camera.position.set(
      view.x * 0.9,
      1.95 - view.y * 0.5 + story.packing * 1.1,
      cameraDistance(story, width / height),
    )
    const lookHeight = lerp(lerp(1.25, 1.02, story.sizes), 1.05, story.packing)
    camera.lookAt(0, lookHeight + story.printing * 0.15, 0)
    renderer.render(scene, camera)
  })

  function placeVase({
    sizes,
    cards: shown,
    packing,
    printed,
    printing,
  }: ReturnType<typeof storyAt>) {
    const scale = lerp(lerp(lerp(1, 0.66, sizes), 0.74, shown), 0.5, packing)
    const base = packing * 0.06 + shown * 0.32
    const top = base + printed * VASE.height * scale
    vase.visible = printed > 0.004
    vase.scale.setScalar(scale)
    vase.position.set(-0.35 * packing, base, 0)
    vase.rotation.y = spin + position * 1.5
    printLine.constant = printed >= 1 ? 9 : top + 0.002

    const turn = spin * 9 + position * 30
    printHead.visible = printing > 0.01
    printHead.position.set(Math.cos(turn) * 0.56, top + (1 - printing) * 2.4, Math.sin(turn) * 0.56)
  }

  function placeSizes(amount: number) {
    small.visible = amount > 0.01
    small.scale.setScalar(Math.max(0.001, 0.44 * amount))
    small.position.set(-1.3 * amount, 0, 0.1)
    small.rotation.y = position - spin
    large.visible = amount > 0.01
    large.scale.setScalar(Math.max(0.001, 0.92 * amount))
    large.position.set(1.55 * amount, 0, -0.25 * amount)
    large.rotation.y = position + spin
    labels.forEach((label, i) => {
      fade(label, smoothstep(0.55, 1, amount))
      label.position.set(SIZES[i].x, -0.34, 1.1)
      label.quaternion.copy(camera.quaternion)
    })
  }

  function placeCards(amount: number) {
    cards.forEach((card, i) => {
      const side = i % 2 ? 1 : -1
      const row = i < 2 ? 1 : -1
      const open = smoothstep(0, 1, clamp(amount * 1.5 - i * 0.16))
      fade(card, amount)
      card.position.set(
        side * lerp(0.3, 1.36, open),
        1.3 + row * lerp(0.2, 0.88, open) + Math.sin(spin * 3 + i) * 0.025,
        row > 0 ? -0.35 : -0.15,
      )
      card.rotation.set(0, view.x * 0.18 - side * 0.2, side * row * -0.015)
      card.scale.setScalar(lerp(0.7, 1, open))
    })
  }

  function placePacking(amount: number) {
    box.visible = amount > 0.01
    box.scale.set(1, Math.max(0.001, smoothstep(0, 0.6, amount)), 1)
    box.position.x = -0.35 * amount
    box.rotation.y = view.x * 0.15 - 0.42
    flaps.forEach((flap, i) => {
      flap.rotation.x = (i % 2 ? 0.95 : 1.25) * smoothstep(0.55, 1, amount)
    })
    fade(invoice, smoothstep(0.7, 1, amount))
    invoice.position.set(1.42, lerp(1.1, 1.75, smoothstep(0.6, 1, amount)), 1)
    invoice.rotation.set(0, -0.22, 0.05)
  }
}

function fade(paper: Paper, amount: number) {
  paper.visible = amount > 0.01
  paper.material.opacity = amount
}

/** Where the reader is: 0 at the hero, then 1 to 4 as each step reaches the reading line. */
function readPosition(parts: Element[]) {
  if (scrollY < 4) return 0
  const line = innerHeight * (innerWidth > 900 ? 0.5 : 0.72)
  const centres = parts.map((part) => {
    const box = part.getBoundingClientRect()
    return box.top + Math.min(box.height, innerHeight) / 2
  })
  return positionFromCentres(centres, line)
}

/** Pointer position from the middle of the window, -0.5 to 0.5 on each axis. */
function trackPointer() {
  const pointer = { x: 0, y: 0 }
  addEventListener(
    'pointermove',
    (event) => {
      pointer.x = event.clientX / innerWidth - 0.5
      pointer.y = event.clientY / innerHeight - 0.5
    },
    { passive: true },
  )
  return pointer
}

/** Cards are drawn once, so Inter must be ready first. Gives up after 2.5 seconds. */
function loadCardFont() {
  const weights = [500, 600, 700].map((weight) => document.fonts.load(`${weight} 40px Inter`))
  return Promise.race([Promise.all(weights), new Promise((resolve) => setTimeout(resolve, 2500))])
}
