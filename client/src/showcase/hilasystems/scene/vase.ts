import {
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  DoubleSide,
  Mesh,
  MeshStandardMaterial,
  RepeatWrapping,
  Vector3,
} from 'three'
import { COLORS } from './colors'
import { surfaceRadius, VASE } from './vaseShape'

const WALL = 0.06

/** [height, inset] rings: up the outside, down the inside, then closed at the base. */
const RINGS = [
  ...Array.from({ length: 65 }, (_, i) => [i / 64, 0]),
  ...Array.from({ length: 25 }, (_, i) => [0.03 + (0.97 * (24 - i)) / 24, WALL]),
  [0.03, Infinity],
]

export function createVase(segments: number) {
  const vase = new Mesh(
    vaseGeometry(segments),
    new MeshStandardMaterial({
      color: COLORS.clay,
      roughness: 0.5,
      side: DoubleSide,
      bumpMap: printLayers(),
      bumpScale: 1.6,
    }),
  )
  vase.castShadow = true
  vase.receiveShadow = true
  return vase
}

function vaseGeometry(segments: number) {
  const perRing = segments + 1
  const positions: number[] = []
  const uvs: number[] = []
  const indices: number[] = []

  RINGS.forEach(([height, inset], ring) => {
    for (let j = 0; j < perRing; j++) {
      const angle = (j / segments) * Math.PI * 2
      const radius = Math.max(0, surfaceRadius(height, angle) - inset)
      positions.push(Math.cos(angle) * radius, height * VASE.height, -Math.sin(angle) * radius)
      uvs.push(j / segments, height)
      if (ring < RINGS.length - 1 && j < segments) {
        const a = ring * perRing + j
        const b = a + perRing
        indices.push(a, b, a + 1, b, b + 1, a + 1)
      }
    }
  })

  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new BufferAttribute(new Float32Array(positions), 3))
  geometry.setAttribute('uv', new BufferAttribute(new Float32Array(uvs), 2))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  hideSeam(geometry, segments)
  return geometry
}

/** The first and last point of each ring share a place, so they share a normal too. */
function hideSeam(geometry: BufferGeometry, segments: number) {
  const normals = geometry.getAttribute('normal')
  for (let ring = 0; ring < RINGS.length; ring++) {
    const first = ring * (segments + 1)
    const last = first + segments
    const normal = new Vector3()
      .fromBufferAttribute(normals, first)
      .add(new Vector3().fromBufferAttribute(normals, last))
      .normalize()
    normals.setXYZ(first, normal.x, normal.y, normal.z)
    normals.setXYZ(last, normal.x, normal.y, normal.z)
  }
}

/** Fine horizontal lines, like the layers of a 3D print. */
function printLayers() {
  const canvas = document.createElement('canvas')
  canvas.width = 4
  canvas.height = 16
  const context = canvas.getContext('2d')!
  for (let y = 0; y < 16; y++) {
    const shade = Math.round(255 * Math.sin((Math.PI * (y + 0.5)) / 16))
    context.fillStyle = `rgb(${shade},${shade},${shade})`
    context.fillRect(0, y, 4, 1)
  }
  const texture = new CanvasTexture(canvas)
  texture.wrapS = RepeatWrapping
  texture.wrapT = RepeatWrapping
  texture.repeat.set(1, 70)
  return texture
}
