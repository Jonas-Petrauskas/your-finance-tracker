import * as THREE from 'three'

export type WeekLiquidMood = {
  leftoverShare: number
  spentShare: number
  hasIncome: boolean
  negative: boolean
  incomplete: boolean
}

export type WeekLiquidHandle = {
  setMood: (mood: WeekLiquidMood) => void
  setReducedMotion: (reduced: boolean) => void
  resize: (width: number, height: number) => void
  dispose: () => void
}

type RibbonSpec = {
  color: number
  radius: number
  width: number
  speed: number
  tilt: number
  twist: number
  kind: 'left' | 'in' | 'out'
}

const RIBBONS: RibbonSpec[] = [
  { color: 0xc7bba6, radius: 0.48, width: 0.22, speed: 0.08, tilt: 0.34, twist: 0.9, kind: 'left' },
  { color: 0xd8d0c2, radius: 0.34, width: 0.16, speed: -0.12, tilt: -0.68, twist: 1.2, kind: 'left' },
  { color: 0x8fbf9a, radius: 0.42, width: 0.17, speed: 0.15, tilt: 0.96, twist: 1.05, kind: 'in' },
  { color: 0x7fa888, radius: 0.29, width: 0.12, speed: -0.18, tilt: -1.08, twist: 1.25, kind: 'in' },
  { color: 0xd0897c, radius: 0.38, width: 0.11, speed: 0.2, tilt: 0.2, twist: 1.1, kind: 'out' },
]

type RibbonShader = {
  uniforms: {
    uTime: { value: number }
    uSpeed: { value: number }
  }
}

function ribbonCurve(spec: RibbonSpec) {
  const points: THREE.Vector3[] = []
  const turns = 1.18
  for (let i = 0; i <= 96; i += 1) {
    const t = (i / 96) * Math.PI * 2 * turns
    const wobble = 0.045 * Math.sin(t * spec.twist)
    points.push(
      new THREE.Vector3(
        Math.cos(t) * (spec.radius + wobble),
        Math.sin(t * 0.55 + spec.tilt) * spec.radius * 0.38,
        Math.sin(t) * (spec.radius - wobble * 0.6),
      ),
    )
  }
  return new THREE.CatmullRomCurve3(points, true)
}

function ribbonGeometry(curve: THREE.CatmullRomCurve3, width: number, segments: number) {
  const frames = curve.computeFrenetFrames(segments, true)
  const positions: number[] = []
  const normals: number[] = []
  const uvs: number[] = []
  const indices: number[] = []

  for (let i = 0; i <= segments; i += 1) {
    const t = i / segments
    const point = curve.getPointAt(t)
    const binormal = frames.binormals[i]
    const normal = frames.normals[i]
    const taper = 0.62 + 0.38 * Math.sin(t * Math.PI * 2.0 + width * 8)
    const half = width * taper * 0.5
    const left = point.clone().addScaledVector(binormal, half)
    const right = point.clone().addScaledVector(binormal, -half)
    positions.push(left.x, left.y, left.z, right.x, right.y, right.z)
    normals.push(normal.x, normal.y, normal.z, normal.x, normal.y, normal.z)
    uvs.push(0, t, 1, t)
  }

  for (let i = 0; i < segments; i += 1) {
    const a = i * 2
    indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2)
  }

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3))
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2))
  geometry.setIndex(indices)
  return geometry
}

function bubbleTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 64
  canvas.height = 64
  const ctx = canvas.getContext('2d')
  if (!ctx) {
    return new THREE.Texture()
  }
  const gradient = ctx.createRadialGradient(24, 22, 2, 32, 32, 30)
  gradient.addColorStop(0, 'rgba(255,255,255,0.95)')
  gradient.addColorStop(0.35, 'rgba(244,241,234,0.45)')
  gradient.addColorStop(1, 'rgba(244,241,234,0)')
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, 64, 64)
  const texture = new THREE.CanvasTexture(canvas)
  texture.needsUpdate = true
  return texture
}

function darkStudio() {
  const env = new THREE.Scene()
  env.background = new THREE.Color(0x121412)

  function panel(
    color: number,
    intensity: number,
    position: [number, number, number],
    size: [number, number],
  ) {
    const material = new THREE.MeshBasicMaterial({
      color,
      side: THREE.DoubleSide,
    })
    material.color.multiplyScalar(intensity)
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(size[0], size[1]), material)
    mesh.position.set(...position)
    mesh.lookAt(0, 0, 0)
    env.add(mesh)
    return mesh
  }

  const panels = [
    panel(0xfff6ea, 3.4, [3.4, 3.8, 2.6], [3.2, 2.2]),
    panel(0xc7bba6, 1.5, [-3.2, 1.4, 2.2], [2.4, 2.6]),
    panel(0x8fbf9a, 1.1, [-2.4, -2.2, -2.8], [2.6, 1.8]),
    panel(0xf4f1ea, 1.6, [0.4, -3.6, 1.8], [3.6, 1.1]),
  ]

  return { env, panels }
}

function hostPanelColor(canvas: HTMLCanvasElement) {
  const host = canvas.closest('.week-check')
  const value = host ? getComputedStyle(host).backgroundColor : 'rgb(27, 30, 27)'
  return new THREE.Color().setStyle(value)
}

function liquidRibbonMaterial(spec: RibbonSpec) {
  const material = new THREE.MeshPhysicalMaterial({
    color: spec.color,
    metalness: 0.02,
    roughness: 0.16,
    transmission: 0.58,
    thickness: 0.22,
    ior: 1.33,
    transparent: true,
    opacity: 0.92,
    envMapIntensity: 0.9,
    clearcoat: 0.45,
    clearcoatRoughness: 0.2,
    side: THREE.DoubleSide,
  })
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = { value: 0 }
    shader.uniforms.uSpeed = { value: Math.abs(spec.speed) * 6.4 }
    shader.vertexShader = `uniform float uTime;\nuniform float uSpeed;\n${shader.vertexShader}`
    shader.vertexShader = shader.vertexShader.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
      float wave = sin(transformed.x * 4.2 + uTime * uSpeed) * 0.028
        + cos(transformed.y * 3.4 - uTime * uSpeed * 0.77) * 0.022
        + sin((transformed.z + transformed.x) * 2.8 + uTime * uSpeed * 1.11) * 0.018;
      transformed += objectNormal * wave;`,
    )
    material.userData.shader = shader
  }
  return material
}

function moodWeight(kind: RibbonSpec['kind'], mood: WeekLiquidMood) {
  if (kind === 'in') {
    return mood.hasIncome ? 1 : 0.18
  }
  if (kind === 'out') {
    return Math.max(0.18, mood.spentShare)
  }
  if (mood.negative) {
    return 0.22
  }
  return Math.max(0.32, mood.leftoverShare)
}

export function canUseWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'))
  } catch {
    return false
  }
}

export function createWeekLiquidScene(
  canvas: HTMLCanvasElement,
  initialMood: WeekLiquidMood,
): WeekLiquidHandle {
  const compact = window.innerWidth < 768
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: !compact,
    alpha: false,
    powerPreference: compact ? 'low-power' : 'high-performance',
  })
  const panelColor = hostPanelColor(canvas)
  renderer.setClearColor(panelColor, 1)
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.02
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.transmissionResolutionScale = compact ? 0.7 : 1

  const scene = new THREE.Scene()
  scene.background = panelColor
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 20)
  camera.position.set(0, 0.02, 4.85)

  const pmrem = new THREE.PMREMGenerator(renderer)
  const studio = darkStudio()
  const environment = pmrem.fromScene(studio.env, 0.04).texture
  studio.panels.forEach((mesh) => {
    mesh.geometry.dispose()
    const material = mesh.material
    if (!Array.isArray(material)) {
      material.dispose()
    }
  })
  scene.environment = environment

  scene.add(new THREE.AmbientLight(0xf4f1ea, 0.52))
  const key = new THREE.DirectionalLight(0xfff6ea, 0.95)
  key.position.set(2.2, 2.4, 3.1)
  scene.add(key)
  const rim = new THREE.DirectionalLight(0x8fbf9a, 0.28)
  rim.position.set(-2.4, -0.6, -1.8)
  scene.add(rim)
  const fill = new THREE.PointLight(0xc7bba6, 0.85, 6)
  fill.position.set(0.15, -0.2, 1.2)
  const inner = new THREE.PointLight(0xf4f1ea, 0.7, 3.2)
  inner.position.set(0, 0.1, 0.2)
  scene.add(inner)
  scene.add(fill)

  const glass = new THREE.Mesh(
    new THREE.SphereGeometry(1, compact ? 40 : 64, compact ? 40 : 64),
    new THREE.MeshPhysicalMaterial({
      color: 0xf4f1ea,
      metalness: 0,
      roughness: 0.018,
      transmission: 1,
      thickness: 0.26,
      ior: 1.42,
      transparent: true,
      envMapIntensity: 1.05,
      clearcoat: 1,
      clearcoatRoughness: 0.04,
      attenuationColor: new THREE.Color(0xd8d0c2),
      attenuationDistance: 3.2,
    }),
  )
  glass.renderOrder = 4
  scene.add(glass)

  const ribbons = RIBBONS.map((spec) => {
    const material = liquidRibbonMaterial(spec)
    const mesh = new THREE.Mesh(ribbonGeometry(ribbonCurve(spec), spec.width, compact ? 72 : 110), material)
    mesh.rotation.x = spec.tilt
    mesh.renderOrder = 1
    scene.add(mesh)
    return { spec, mesh, material }
  })

  const bubbleCount = compact ? 10 : 16
  const bubbleGeometry = new THREE.SphereGeometry(1, 12, 12)
  const bubbleMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xf4f1ea,
    roughness: 0.08,
    metalness: 0,
    transmission: 0.85,
    thickness: 0.12,
    transparent: true,
    opacity: 0.55,
    envMapIntensity: 1,
  })
  const bubbles = Array.from({ length: bubbleCount }, (_, index) => {
    const mesh = new THREE.Mesh(bubbleGeometry, bubbleMaterial)
    const radius = 0.16 + ((index * 17) % 10) * 0.05
    const theta = index * 1.7
    const phi = 0.6 + (index % 5) * 0.35
    mesh.position.set(
      radius * Math.sin(phi) * Math.cos(theta),
      radius * Math.cos(phi) * 0.8,
      radius * Math.sin(phi) * Math.sin(theta),
    )
    const size = 0.012 + (index % 4) * 0.006
    mesh.scale.setScalar(size)
    mesh.renderOrder = 2
    scene.add(mesh)
    return {
      mesh,
      seed: index * 0.73,
      origin: mesh.position.clone(),
    }
  })

  const particleCount = compact ? 28 : 64
  const positions = new Float32Array(particleCount * 3)
  const seeds = new Float32Array(particleCount)
  for (let i = 0; i < particleCount; i += 1) {
    const radius = 0.2 + Math.random() * 0.58
    const theta = Math.random() * Math.PI * 2
    const phi = Math.acos(2 * Math.random() - 1)
    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
    positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
    positions[i * 3 + 2] = radius * Math.cos(phi)
    seeds[i] = Math.random() * Math.PI * 2
  }
  const particleGeometry = new THREE.BufferGeometry()
  particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  const sprite = bubbleTexture()
  const particles = new THREE.Points(
    particleGeometry,
    new THREE.PointsMaterial({
      map: sprite,
      color: 0xf4f1ea,
      size: compact ? 0.034 : 0.028,
      transparent: true,
      opacity: 0.7,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  )
  particles.renderOrder = 3
  scene.add(particles)

  let mood = initialMood
  let reduced = false
  let frame = 0
  let running = true
  const clock = new THREE.Clock()

  function applyMood(next: WeekLiquidMood) {
    mood = next
    ribbons.forEach(({ spec, mesh, material }) => {
      const weight = moodWeight(spec.kind, mood)
      const dim = mood.incomplete ? 0.72 : 1
      material.opacity = (0.38 + weight * 0.54) * dim
      mesh.scale.setScalar(0.84 + weight * 0.2)
      mesh.visible = weight > 0.12
    })
  }

  applyMood(initialMood)

  function draw(time: number) {
    ribbons.forEach(({ spec, mesh, material }) => {
      const shader = material.userData.shader as RibbonShader | undefined
      if (shader) {
        shader.uniforms.uTime.value = time
      }
      mesh.rotation.y = time * spec.speed
      mesh.rotation.z = Math.sin(time * spec.speed * 0.55) * 0.16
      mesh.rotation.x = spec.tilt + Math.sin(time * spec.speed * 0.33) * 0.08
    })
    bubbles.forEach(({ mesh, seed, origin }) => {
      mesh.position.set(
        origin.x + Math.sin(time * 0.22 + seed) * 0.035,
        origin.y + Math.cos(time * 0.18 + seed * 1.3) * 0.04,
        origin.z + Math.sin(time * 0.16 + seed * 0.7) * 0.03,
      )
    })
    particles.rotation.y = time * 0.045
    particles.rotation.x = Math.sin(time * 0.06) * 0.07
    const attr = particleGeometry.getAttribute('position')
    for (let i = 0; i < particleCount; i += 1) {
      attr.setY(i, positions[i * 3 + 1] + Math.sin(time * 0.28 + seeds[i]) * 0.028)
    }
    attr.needsUpdate = true
    renderer.render(scene, camera)
  }

  function stopLoop() {
    if (frame) {
      window.cancelAnimationFrame(frame)
      frame = 0
    }
  }

  function tick() {
    if (!running) {
      return
    }
    if (reduced) {
      frame = 0
      draw(0.8)
      return
    }
    frame = window.requestAnimationFrame(tick)
    draw(clock.getElapsedTime())
  }

  tick()

  return {
    setMood: applyMood,
    setReducedMotion(next) {
      reduced = next
      if (reduced) {
        stopLoop()
        draw(0.8)
        return
      }
      if (!frame && running) {
        clock.start()
        tick()
      }
    },
    resize(width, height) {
      const nextPanel = hostPanelColor(canvas)
      panelColor.copy(nextPanel)
      renderer.setClearColor(panelColor, 1)
      const pixelRatio = Math.min(window.devicePixelRatio || 1, width < 420 ? 1.5 : 2)
      renderer.setPixelRatio(pixelRatio)
      renderer.setSize(width, height, false)
      camera.aspect = width / Math.max(height, 1)
      camera.updateProjectionMatrix()
      draw(reduced ? 0.8 : clock.getElapsedTime())
    },
    dispose() {
      running = false
      stopLoop()
      ribbons.forEach(({ mesh, material }) => {
        mesh.geometry.dispose()
        material.dispose()
      })
      glass.geometry.dispose()
      glass.material.dispose()
      bubbleGeometry.dispose()
      bubbleMaterial.dispose()
      particleGeometry.dispose()
      particles.material.dispose()
      sprite.dispose()
      environment.dispose()
      pmrem.dispose()
      renderer.dispose()
    },
  }
}
