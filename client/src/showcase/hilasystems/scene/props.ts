import {
  BoxGeometry,
  ConeGeometry,
  CylinderGeometry,
  DoubleSide,
  Group,
  Mesh,
  MeshStandardMaterial,
  PlaneGeometry,
} from 'three'
import { COLORS } from './colors'

/** The printer's nozzle on its rail. */
export function createPrintHead() {
  const metal = new MeshStandardMaterial({ color: COLORS.steel, metalness: 0.35, roughness: 0.35 })
  const nozzle = new Mesh(new ConeGeometry(0.11, 0.2, 24), metal)
  nozzle.rotation.x = Math.PI
  nozzle.position.y = 0.1
  nozzle.castShadow = true

  const body = new Mesh(
    new BoxGeometry(0.36, 0.3, 0.36),
    new MeshStandardMaterial({ color: COLORS.blue, roughness: 0.5 }),
  )
  body.position.y = 0.35
  body.castShadow = true

  const rail = new Mesh(new CylinderGeometry(0.045, 0.045, 9, 16), metal)
  rail.rotation.z = Math.PI / 2
  rail.position.y = 0.4

  return new Group().add(nozzle, body, rail)
}

const BOX_SIZE = 1.7
const BOX_HEIGHT = 1.25

/** An open shipping box. `flaps` turn on their x axis to open. */
export function createBox() {
  const half = BOX_SIZE / 2
  const cardboard = new MeshStandardMaterial({
    color: COLORS.cardboard,
    roughness: 0.85,
    side: DoubleSide,
  })
  const box = new Group()
  const flaps: Group[] = []
  const sides = [
    { x: 0, z: half, turn: 0 },
    { x: half, z: 0, turn: Math.PI / 2 },
    { x: 0, z: -half, turn: Math.PI },
    { x: -half, z: 0, turn: -Math.PI / 2 },
  ]

  for (const { x, z, turn } of sides) {
    const wall = new Mesh(new BoxGeometry(BOX_SIZE, BOX_HEIGHT, 0.04), cardboard)
    wall.position.set(x, BOX_HEIGHT / 2, z)
    wall.rotation.y = turn
    wall.castShadow = true
    wall.receiveShadow = true

    const sheet = new Mesh(new BoxGeometry(BOX_SIZE, 0.62, 0.035), cardboard)
    sheet.position.y = 0.31
    sheet.castShadow = true
    const flap = new Group().add(sheet)
    const hinge = new Group().add(flap)
    hinge.position.set(x, BOX_HEIGHT, z)
    hinge.rotation.y = turn

    flaps.push(flap)
    box.add(wall, hinge)
  }

  const addressLabel = new Mesh(
    new PlaneGeometry(0.62, 0.42),
    new MeshStandardMaterial({ color: '#fff', roughness: 0.7 }),
  )
  addressLabel.position.set(0.35, 0.72, half + 0.025)
  box.add(addressLabel)

  return { box, flaps }
}
