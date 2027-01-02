import { CanvasTexture, Mesh, MeshBasicMaterial, PlaneGeometry, SRGBColorSpace } from 'three'
import { COLORS } from './colors'
import { outlineRadius, VASE } from './vaseShape'

/** Flat pieces drawn on a canvas: listing cards, size labels and the invoice. */
export type Paper = Mesh<PlaneGeometry, MeshBasicMaterial>

type Draw = (context: CanvasRenderingContext2D) => void

export interface ListingCard {
  marketplace: string
  title: string
  ready: boolean
}

const font = (weight: number, size: number) => `${weight} ${size}px Inter, sans-serif`

function createPaper(width: number, height: number, worldWidth: number, draw: Draw): Paper {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  draw(canvas.getContext('2d')!)
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  texture.anisotropy = 8
  return new Mesh(
    new PlaneGeometry(worldWidth, (worldWidth * height) / width),
    new MeshBasicMaterial({ map: texture, transparent: true, toneMapped: false }),
  )
}

export function createListingCard({ marketplace, title, ready }: ListingCard) {
  const width = 600
  const height = 800
  return createPaper(width, height, 1.2, (context) => {
    panel(context, 0, 0, width, height, 44, '#fff')
    text(context, marketplace, 40, 88, font(700, 54), COLORS.ink)

    const tag = ready ? 'Ready' : 'Soon'
    context.font = font(600, 30)
    const tagWidth = context.measureText(tag).width + 40
    panel(context, width - 40 - tagWidth, 46, tagWidth, 54, 27, ready ? COLORS.blue : COLORS.soft)
    text(context, tag, width - 20 - tagWidth, 84, font(600, 30), ready ? '#fff' : COLORS.blueDark)

    panel(context, 40, 130, width - 80, 360, 26, COLORS.soft)
    vasePicture(context, width / 2, 466, 122)

    wrappedText(context, title, 40, 556, width - 80, 48, font(600, 38))
    text(context, '€34.00', 40, 742, font(700, 50), COLORS.ink)
    if (ready) text(context, '3 sizes', width - 40, 740, font(500, 30), COLORS.muted, 'right')
  })
}

export function createSizeLabel(size: string, detail: string) {
  return createPaper(520, 190, 0.95, (context) => {
    panel(context, 0, 0, 520, 190, 40, '#fff')
    text(context, size, 260, 84, font(700, 58), COLORS.ink, 'center')
    text(context, detail, 260, 148, font(500, 46), COLORS.muted, 'center')
  })
}

export function createInvoice() {
  return createPaper(520, 640, 1.05, (context) => {
    panel(context, 0, 0, 520, 640, 36, '#fff')
    text(context, 'Invoice', 44, 92, font(700, 52), COLORS.ink)
    text(context, 'Order 1042, Etsy', 44, 146, font(500, 34), COLORS.muted)
    text(context, 'Spiral vase, medium', 44, 250, font(500, 34), COLORS.muted)
    text(context, '€34.00', 476, 250, font(500, 34), COLORS.muted, 'right')
    text(context, 'Shipping', 44, 314, font(500, 34), COLORS.muted)
    text(context, '€4.90', 476, 314, font(500, 34), COLORS.muted, 'right')
    panel(context, 44, 364, 432, 3, 0, COLORS.line)
    text(context, 'Total', 44, 440, font(700, 46), COLORS.ink)
    text(context, '€38.90', 476, 440, font(700, 46), COLORS.ink, 'right')
    panel(context, 44, 500, 432, 86, 24, COLORS.soft)
    text(context, 'Packing slip ready', 260, 556, font(600, 36), COLORS.blueDark, 'center')
  })
}

function panel(
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
  fill: string,
) {
  context.beginPath()
  context.roundRect(x, y, width, height, radius)
  context.fillStyle = fill
  context.fill()
}

function text(
  context: CanvasRenderingContext2D,
  value: string,
  x: number,
  y: number,
  style: string,
  fill: string,
  align: CanvasTextAlign = 'left',
) {
  context.font = style
  context.fillStyle = fill
  context.textAlign = align
  context.fillText(value, x, y)
}

function wrappedText(
  context: CanvasRenderingContext2D,
  value: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  style: string,
) {
  context.font = style
  const lines = ['']
  for (const word of value.split(' ')) {
    const longer = `${lines[lines.length - 1]} ${word}`.trim()
    if (context.measureText(longer).width > maxWidth) lines.push(word)
    else lines[lines.length - 1] = longer
  }
  lines.forEach((line, i) => text(context, line, x, y + i * lineHeight, style, COLORS.ink))
}

/** The product photo on a card: the vase outline with a soft shadow side and print lines. */
function vasePicture(
  context: CanvasRenderingContext2D,
  centre: number,
  base: number,
  scale: number,
) {
  const steps = Array.from({ length: 41 }, (_, i) => i / 40)
  const height = VASE.height * scale
  const side = (direction: 1 | -1) => (t: number) =>
    context.lineTo(centre + direction * outlineRadius(t) * scale, base - t * height)

  context.save()
  context.beginPath()
  steps.forEach(side(1))
  steps.toReversed().forEach(side(-1))
  context.closePath()
  context.fillStyle = COLORS.clay
  context.fill()
  context.clip()
  context.fillStyle = 'rgba(23, 33, 56, 0.13)'
  context.fillRect(centre + scale * 0.15, base - height, scale * 2, height)
  context.fillStyle = 'rgba(255, 255, 255, 0.3)'
  for (let y = base; y > base - height; y -= 9)
    context.fillRect(centre - scale * 1.3, y - 1, scale * 2.6, 2)
  context.restore()
}
