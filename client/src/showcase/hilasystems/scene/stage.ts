import {
  DirectionalLight,
  HemisphereLight,
  Mesh,
  PCFShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  ShadowMaterial,
  WebGLRenderer,
} from 'three'
import { COLORS } from './colors'

/** Renderer, camera, lights and a floor that only shows shadows. */
export function createStage(canvas: HTMLCanvasElement) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = PCFShadowMap
  renderer.localClippingEnabled = true

  const key = new DirectionalLight('#fff6ee', 2.6)
  key.position.set(-4, 7, 5)
  key.castShadow = true
  key.shadow.mapSize.set(1024, 1024)
  key.shadow.radius = 7
  key.shadow.bias = -0.0006
  key.shadow.normalBias = 0.03
  Object.assign(key.shadow.camera, { left: -4, right: 4, top: 5, bottom: -3 })

  const rim = new DirectionalLight(COLORS.sky, 1.6)
  rim.position.set(5, 3, -4)

  const floor = new Mesh(
    new PlaneGeometry(30, 30),
    new ShadowMaterial({ color: COLORS.navy, opacity: 0.16, depthWrite: false }),
  )
  floor.rotation.x = -Math.PI / 2
  floor.receiveShadow = true
  floor.renderOrder = -1

  const scene = new Scene()
  scene.add(new HemisphereLight('#ffffff', '#b9c9ee', 1.9), key, rim, floor)

  return { renderer, scene, camera: new PerspectiveCamera(30, 1, 0.1, 60) }
}
