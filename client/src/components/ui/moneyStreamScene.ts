import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Camera,
  Color,
  LineSegments,
  NormalBlending,
  Points,
  Scene,
  ShaderMaterial,
  SRGBColorSpace,
  Vector2,
  Vector3,
  WebGLRenderer,
} from 'three'
import type { StreamFact, StreamGap, StreamShape } from '../../lib/moneyStream'
import { PHONE_MQ } from '../../lib/breakpoints'
import type { StreamLook } from '../../lib/streamLooks'

export type MoneyStreamMood = {
  shape: StreamShape
  dimmed: boolean
}

export type MoneyStreamHandle = {
  setMood: (mood: MoneyStreamMood) => void
  setActive: (fact: StreamFact | null) => void
  /** Mouse position in the box, from 0 to 1. Null when it leaves. */
  setPointer: (point: { x: number; y: number } | null) => void
  setReducedMotion: (reduced: boolean) => void
  setPaused: (paused: boolean) => void
  refreshColors: () => void
  resize: (width: number, height: number) => void
  dispose: () => void
}

/** Time constants in seconds: about 700ms and 200ms to settle. */
const SHAPE_TAU = 0.18
const GLOW_TAU = 0.055
const FILL_SECONDS = 0.9
const FILL_END = 1.3
const FLOW_SPEED = 0.075
const POINTER_TAU = 0.12

// Fibers and particles share one path, so they always line up.
const VERTEX = /* glsl */ `
attribute vec4 aSeed; // lane, start along the flow, random, random
uniform float uFlowLeft;
uniform float uFlowOut;
uniform float uTime;
uniform float uFill;
uniform float uLeftShare;
uniform float uIncomeShare;
uniform float uStart;
uniform float uEmpty;
uniform float uStrength;
uniform float uPixelRatio;
uniform float uPoints;
uniform float uLight;
uniform vec3 uGlow; // in, out, left
uniform vec3 uGapIn; // middle, half width, half height
uniform vec3 uGapLeft;
uniform vec3 uGapOut;
uniform float uBleed;
uniform float uOutFollows;
uniform float uParticleSize;
uniform vec2 uThickness; // start, end
uniform vec2 uOffsets; // left, out
uniform vec2 uLeftBend;
uniform vec2 uOutBend;
uniform vec2 uSize;
uniform vec3 uPointer; // x, y, strength
uniform vec3 uIn;
uniform vec3 uOut;
uniform vec3 uLeft;
uniform vec3 uNeutral;
varying vec4 vColor;

// Strands part around text. Each keeps its side, so none cross the opening.
float part(vec3 gap, float along, float low, float high) {
  if (gap.y <= 0.0) return 0.0;
  float t = (along - gap.x) / gap.y;
  float side = (aSeed.x - (low + high) * 0.5) / max((high - low) * 0.5, 0.001);
  return (side < 0.0 ? -1.0 : 1.0) * gap.z * exp(-t * t * t * t) * (1.0 - 0.62 * min(1.0, abs(side)));
}

void main() {
  float lane = aSeed.x;
  float isOut = step(uLeftShare, lane);
  float isMissing = step(uIncomeShare, lane) * step(uIncomeShare, 0.9999);
  float flow = mix(uFlowLeft, uFlowOut, isOut);

  float along = mix(aSeed.y, fract(aSeed.y + flow * (0.75 + 0.5 * aSeed.z)), uPoints);
  // Same path as laneAcross in lib/moneyStream.ts.
  float from = uStart + lane * uThickness.x;
  float leftBend = smoothstep(uLeftBend.x, uLeftBend.y, along);
  float outBend = smoothstep(uOutBend.x, uOutBend.y, along) * isOut;
  float across = mix(from, uOffsets.x + lane * uThickness.y, leftBend * mix(1.0, uOutFollows, isOut));
  across = mix(across, uOffsets.y + lane * uThickness.y, outBend);
  across += 0.007 * sin(along * 7.0 + uTime * 0.5 + lane * 9.0);
  // Neighbouring fibers weave over each other instead of running in rows.
  across += 0.02 * (aSeed.w - 0.5) * sin(along * (5.0 + 5.0 * aSeed.z) + aSeed.w * 6.2832 + uTime * 0.35);
  across += uPoints * (aSeed.w - 0.5) * 0.016;
  across += part(uGapIn, along, 0.0, uIncomeShare);
  across += mix(part(uGapLeft, along, 0.0, uLeftShare), part(uGapOut, along, uLeftShare, uIncomeShare), isOut);

  float run = along * (1.0 + 2.0 * uBleed) - uBleed;
  vec2 place = vec2(run, across);
  vec2 away = (place - uPointer.xy) * uSize;
  float push = exp(-dot(away, away) / 16000.0) * uPointer.z;
  // Eases to nothing at the mouse itself, so fibers bend instead of tearing.
  place += away / (length(away) + 70.0) * push * 46.0 / uSize;

  gl_Position = vec4(place.x * 2.0 - 1.0, 1.0 - place.y * 2.0, 0.0, 1.0);
  // Mostly fine dust, with a few larger sparks.
  float near = pow(aSeed.z, 7.0);
  gl_PointSize = (1.3 + 3.4 * near) * uPixelRatio * uParticleSize;

  // Feather the edge of each part so nothing ends in a hard line.
  float low = mix(0.0, uLeftShare, isOut);
  float high = mix(uLeftShare, 1.0, isOut);
  float middle = 1.0 - abs((lane - low) / max(high - low, 0.001) * 2.0 - 1.0);
  float feather = mix(0.45, 1.0, smoothstep(0.0, 0.35, middle));

  float turned = smoothstep(0.22, 0.62, along);
  vec3 branch = mix(uLeft, uOut, isOut);
  vec3 color = mix(mix(uIn, branch, max(turned, isMissing)), uNeutral, uEmpty);

  float own = mix(uGlow.z, uGlow.y, isOut);
  float other = mix(uGlow.y, uGlow.z, isOut);
  float rest = mix(1.0, mix(1.4, 0.72, isOut), turned);
  float bright = mix(rest, 1.7, max(own, uGlow.x)) * (1.0 - 0.8 * other);

  bright *= 1.0 + 0.9 * push;

  // A slow pulse of light travels along every fiber.
  float pulse = 0.5 + 0.5 * sin((along * 2.0 - flow * 2.2) * 6.2832 + lane * 23.0 + aSeed.z * 6.0);
  float strand = 0.35 + 1.1 * aSeed.w * aSeed.w;
  float fiber = strand * (0.17 + 0.42 * pulse * pulse * pulse * (1.0 - uEmpty));
  // Lines are one device pixel wide, so sharp screens need them brighter.
  fiber *= 1.0 + 0.6 * (uPixelRatio - 1.0);
  float grain = 0.34 + 0.66 * near;
  float alpha = mix(fiber, grain, uPoints);
  alpha *= mix(1.0, 1.5, uLight);
  alpha *= feather * bright * uStrength;
  alpha *= smoothstep(0.0, 0.08, along) * (1.0 - smoothstep(0.93, 1.0, along));
  alpha *= 1.0 - smoothstep(uFill - 0.22, uFill, along);
  alpha *= mix(1.0, 0.5 * smoothstep(0.26, 0.48, along), isMissing);
  alpha *= mix(1.0, mix(0.3, step(0.72, aSeed.w) * 0.6, uPoints), uEmpty);

  vColor = vec4(mix(color, vec3(1.0), 0.25 * max(own, uGlow.x) * near * (1.0 - uLight)), alpha);
}`

const FRAGMENT = /* glsl */ `
uniform float uPoints;
varying vec4 vColor;
void main() {
  float soft = 1.0 - smoothstep(0.15, 0.5, length(gl_PointCoord - 0.5));
  gl_FragColor = vec4(vColor.rgb, vColor.a * mix(1.0, soft, uPoints));
}`

function readToken(host: Element, name: string, target: Vector3) {
  const color = new Color(getComputedStyle(host).getPropertyValue(name).trim())
  // The shader writes display values directly, so keep the colour in sRGB.
  const rgb = color.getRGB({ r: 0, g: 0, b: 0 }, SRGBColorSpace)
  target.set(rgb.r, rgb.g, rgb.b)
}

function seededGeometry(seeds: Float32Array) {
  const geometry = new BufferGeometry()
  geometry.setAttribute('aSeed', new BufferAttribute(seeds, 4))
  // Three.js reads the vertex count from `position`; the shader ignores it.
  geometry.setAttribute(
    'position',
    new BufferAttribute(new Float32Array((seeds.length / 4) * 3), 3),
  )
  return geometry
}

/** Small repeatable random source, so the stream looks the same every visit. */
function randomSource() {
  let state = 20261225
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    return state / 4294967296
  }
}

/** Lanes are spread evenly, so every part gets its fair share of particles. */
function particleSeeds(count: number) {
  const random = randomSource()
  const seeds = new Float32Array(count * 4)
  for (let i = 0; i < count; i += 1) {
    seeds.set([(i + random()) / count, random(), random(), random()], i * 4)
  }
  return seeds
}

function fiberSeeds(count: number, steps: number) {
  const seeds = new Float32Array(count * steps * 2 * 4)
  const random = randomSource()
  let offset = 0
  for (let i = 0; i < count; i += 1) {
    const lane = (i + random()) / count
    const [phase, weight] = [random(), random()]
    for (let step = 0; step < steps; step += 1) {
      seeds.set([lane, step / steps, phase, weight], offset)
      seeds.set([lane, (step + 1) / steps, phase, weight], offset + 4)
      offset += 8
    }
  }
  return seeds
}

export function createMoneyStreamScene(
  canvas: HTMLCanvasElement,
  initialMood: MoneyStreamMood,
  look: StreamLook,
): MoneyStreamHandle {
  const { path } = look
  const density = window.matchMedia(PHONE_MQ).matches
    ? look.compact
    : look.regular
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true })
  renderer.setClearColor(0x000000, 0)
  const scene = new Scene()
  const camera = new Camera()

  const uniforms = {
    uFlowLeft: { value: 0 },
    uFlowOut: { value: 0 },
    uTime: { value: 0 },
    uFill: { value: 0 },
    uLeftShare: { value: initialMood.shape.leftShare },
    uIncomeShare: { value: initialMood.shape.incomeShare },
    uStart: { value: initialMood.shape.startOffset },
    uEmpty: { value: initialMood.shape.empty ? 1 : 0 },
    uStrength: { value: initialMood.dimmed ? 0.6 : 1 },
    uPixelRatio: { value: 1 },
    uLight: { value: 0 },
    uGlow: { value: new Vector3() },
    uGapIn: { value: new Vector3() },
    uGapLeft: { value: new Vector3() },
    uGapOut: { value: new Vector3() },
    uBleed: { value: path.bleed },
    uOutFollows: { value: path.outFollows ? 1 : 0 },
    uParticleSize: { value: look.particleSize },
    uThickness: { value: new Vector2(...path.thickness) },
    uOffsets: { value: new Vector2(path.leftOffset, path.outOffset) },
    uLeftBend: { value: new Vector2(...path.leftBend) },
    uOutBend: { value: new Vector2(...path.outBend) },
    uSize: { value: new Vector2(1, 1) },
    uPointer: { value: new Vector3() },
    uIn: { value: new Vector3() },
    uOut: { value: new Vector3() },
    uLeft: { value: new Vector3() },
    uNeutral: { value: new Vector3() },
  }

  function material(points: number) {
    return new ShaderMaterial({
      uniforms: { ...uniforms, uPoints: { value: points } },
      vertexShader: VERTEX,
      fragmentShader: FRAGMENT,
      transparent: true,
      depthTest: false,
      depthWrite: false,
    })
  }

  const fibers = new LineSegments(
    seededGeometry(fiberSeeds(density.fibers, look.fiberSteps)),
    material(0),
  )
  const particles = new Points(
    seededGeometry(particleSeeds(density.particles)),
    material(1),
  )
  const parts = [fibers, particles]
  parts.forEach((part) => {
    part.frustumCulled = false
    scene.add(part)
  })

  let mood = initialMood
  let active: StreamFact | null = null
  let pointer: { x: number; y: number } | null = null
  let reduced = false
  let paused = false
  let frame = 0
  let last = 0

  /** Move every eased value towards its target; `dt` of Infinity jumps there. */
  function step(dt: number) {
    const slow = 1 - Math.exp(-dt / SHAPE_TAU)
    const quick = 1 - Math.exp(-dt / GLOW_TAU)
    const ease = (uniform: { value: number }, target: number, amount: number) => {
      uniform.value += (target - uniform.value) * amount
    }
    ease(uniforms.uLeftShare, mood.shape.leftShare, slow)
    ease(uniforms.uIncomeShare, mood.shape.incomeShare, slow)
    ease(uniforms.uStart, mood.shape.startOffset, slow)
    ease(uniforms.uEmpty, mood.shape.empty ? 1 : 0, slow)
    ease(uniforms.uStrength, mood.dimmed ? 0.6 : 1, quick)
    uniforms.uFill.value = Math.min(
      FILL_END,
      uniforms.uFill.value + (dt / FILL_SECONDS) * FILL_END,
    )
    const glow = uniforms.uGlow.value
    glow.x += ((active === 'in' ? 1 : 0) - glow.x) * quick
    glow.y += ((active === 'out' ? 1 : 0) - glow.y) * quick
    glow.z += ((active === 'left' ? 1 : 0) - glow.z) * quick
    const push = 1 - Math.exp(-dt / POINTER_TAU)
    const at = uniforms.uPointer.value
    if (pointer) {
      at.x += (pointer.x - at.x) * push
      at.y += (pointer.y - at.y) * push
    }
    at.z += ((pointer ? 1 : 0) - at.z) * push
  }

  function render() {
    renderer.render(scene, camera)
  }

  function tick(now: number) {
    const dt = last ? Math.min((now - last) / 1000, 0.05) : 0
    last = now
    step(dt)
    const glow = uniforms.uGlow.value
    const flow = dt * FLOW_SPEED * (1 - uniforms.uEmpty.value)
    uniforms.uTime.value += dt * (1 - uniforms.uEmpty.value)
    uniforms.uFlowLeft.value += flow * (1 + 1.2 * glow.x)
    uniforms.uFlowOut.value += flow * (1 + 1.2 * Math.max(glow.x, glow.y))
    render()
    frame = window.requestAnimationFrame(tick)
  }

  /** Run the loop only when it is visible and motion is welcome. */
  function sync() {
    window.cancelAnimationFrame(frame)
    frame = 0
    last = 0
    if (reduced) {
      step(Infinity)
      render()
    } else if (!paused) {
      frame = window.requestAnimationFrame(tick)
    }
  }

  function refreshColors() {
    readToken(canvas, '--income', uniforms.uIn.value)
    readToken(canvas, '--expense', uniforms.uOut.value)
    readToken(canvas, '--brand', uniforms.uLeft.value)
    readToken(canvas, '--muted', uniforms.uNeutral.value)
    // Muted text is dark only in the light appearance. Adding light works on
    // a dark panel; on white the particles have to be painted instead.
    const light = uniforms.uNeutral.value.x < 0.5
    uniforms.uLight.value = light ? 1 : 0
    parts.forEach((part) => {
      part.material.blending = light ? NormalBlending : AdditiveBlending
    })
    if (!frame) render()
  }

  refreshColors()

  return {
    setMood(next) {
      mood = next
      if (reduced) sync()
    },
    setActive(next) {
      active = next
      if (reduced) sync()
    },
    setPointer(next) {
      // Coming back in, start at the mouse instead of sliding from the old spot.
      if (next && !pointer && uniforms.uPointer.value.z < 0.05) {
        uniforms.uPointer.value.setX(next.x).setY(next.y)
      }
      pointer = reduced ? null : next
    },
    setReducedMotion(next) {
      reduced = next
      sync()
    },
    setPaused(next) {
      if (paused === next) return
      paused = next
      sync()
    },
    refreshColors,
    resize(width, height) {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      uniforms.uPixelRatio.value = ratio
      renderer.setPixelRatio(ratio)
      renderer.setSize(width, height, false)
      uniforms.uSize.value.set(width, height)
      if (look.gaps) {
        const { in: inGap, left, out } = look.gaps
        const run = width * (1 + 2 * path.bleed)
        const fit = (target: Vector3, gap: StreamGap) =>
          target.set(gap.at, gap.halfWidth / run, gap.halfHeight / height)
        fit(uniforms.uGapIn.value, inGap)
        fit(uniforms.uGapLeft.value, left)
        fit(uniforms.uGapOut.value, out)
      }
      render()
    },
    dispose() {
      window.cancelAnimationFrame(frame)
      parts.forEach((part) => {
        part.geometry.dispose()
        part.material.dispose()
      })
      renderer.dispose()
    },
  }
}
