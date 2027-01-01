'use client'

import type { PointerEvent as ReactPointerEvent, ReactNode } from 'react'
import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useFBO, useTexture } from '@react-three/drei'
import {
  LinearMipmapLinearFilter,
  ShaderMaterial,
  Plane,
  PerspectiveCamera,
  Raycaster,
  Vector2,
  Vector3,
  Vector4,
} from 'three'
import { useSun } from './useSun'
import type { solarPosition } from './solar'
import { CameraRig } from './CameraRig'
import { SceneOutput } from './SceneOutput'
import { useAtmosphere } from './atmosphere'
import { createFrameMonitor, profiles, startingLevel } from './graphics'
import { makeSky } from './stars'
import { vertexShader, fragmentShader } from './ocean'
import { useLanguage } from '../LanguageProvider'
import type { copy } from '../i18n'

type GameCopy = (typeof copy)[keyof typeof copy]['game']

// Phones and tablets get on-screen controls; touch laptops with a fine pointer
// keep the keyboard bindings unless their primary input is touch.
function detectTouch() {
  if (typeof window === 'undefined') return false
  const coarse = window.matchMedia('(pointer: coarse)').matches
  const touchPoints = navigator.maxTouchPoints > 0 || 'ontouchstart' in window
  return coarse || (touchPoints && window.matchMedia('(max-width: 1024px)').matches)
}

function useTouchDevice() {
  const [touch, setTouch] = useState(detectTouch)
  useEffect(() => {
    const lists = ['(pointer: coarse)', '(max-width: 1024px)'].map(q => window.matchMedia(q))
    const update = () => setTouch(detectTouch())
    update()
    lists.forEach(list => list.addEventListener('change', update))
    window.addEventListener('resize', update)
    return () => {
      lists.forEach(list => list.removeEventListener('change', update))
      window.removeEventListener('resize', update)
    }
  }, [])
  return touch
}

function sendKey(type: 'keydown' | 'keyup', code: string) {
  window.dispatchEvent(
    new KeyboardEvent(type, { code, key: code === 'Space' ? ' ' : code, bubbles: true, cancelable: true }),
  )
}

// Press-and-hold touch button wired to the same key codes the keyboard uses.
// Pointer capture keeps the key held while the finger slides off the button.
function HoldButton({
  code,
  className,
  label,
  children,
}: {
  code: string
  className: string
  label: string
  children: ReactNode
}) {
  const pointers = useRef(new Set<number>())
  const active = useRef(false)
  const [pressed, setPressed] = useState(false)

  function release(event: ReactPointerEvent<HTMLButtonElement>) {
    if (!pointers.current.delete(event.pointerId) || pointers.current.size) return
    active.current = false
    setPressed(false)
    sendKey('keyup', code)
  }

  useEffect(
    () => () => {
      if (!active.current) return
      active.current = false
      sendKey('keyup', code)
    },
    [code],
  )

  return (
    <button
      type="button"
      className={className}
      aria-label={label}
      data-pressed={pressed || undefined}
      onPointerDown={event => {
        if (event.pointerType === 'mouse' && event.button !== 0) return
        event.preventDefault()
        try {
          event.currentTarget.setPointerCapture?.(event.pointerId)
        } catch {
          // Synthetic or already-released pointers cannot be captured.
        }
        pointers.current.add(event.pointerId)
        if (active.current) return
        active.current = true
        setPressed(true)
        sendKey('keydown', code)
      }}
      onPointerUp={release}
      onPointerCancel={release}
      onLostPointerCapture={release}
      onContextMenu={event => event.preventDefault()}
    >
      {children}
    </button>
  )
}

function TouchControls({ t }: { t: GameCopy }) {
  function zoom(deltaY: number) {
    const canvas = document.querySelector<HTMLCanvasElement>('.game-canvas canvas')
    canvas?.dispatchEvent(new WheelEvent('wheel', { deltaY, bubbles: true, cancelable: true }))
  }

  return (
    <div className="touch-controls" role="group" aria-label={t.touchAria}>
      <div className="touch-pad" role="group" aria-label={t.move}>
        <HoldButton code="KeyW" className="tc-btn tc-up" label={t.forward}>
          <span aria-hidden="true">▲</span>
        </HoldButton>
        <HoldButton code="KeyA" className="tc-btn tc-left" label={t.strafeLeft}>
          <span aria-hidden="true">◀</span>
        </HoldButton>
        <HoldButton code="KeyS" className="tc-btn tc-down" label={t.back}>
          <span aria-hidden="true">▼</span>
        </HoldButton>
        <HoldButton code="KeyD" className="tc-btn tc-right" label={t.strafeRight}>
          <span aria-hidden="true">▶</span>
        </HoldButton>
      </div>
      <div className="touch-zoom">
        <button type="button" aria-label={t.zoomIn} onClick={() => zoom(-120)}>
          <span aria-hidden="true">＋</span>
        </button>
        <button type="button" aria-label={t.zoomOut} onClick={() => zoom(120)}>
          <span aria-hidden="true">−</span>
        </button>
      </div>
      <div className="touch-side">
        <div className="touch-turn" role="group">
          <HoldButton code="KeyQ" className="tc-btn tc-turn" label={t.turnLeft}>
            <span aria-hidden="true">↺</span>
          </HoldButton>
          <HoldButton code="KeyE" className="tc-btn tc-turn" label={t.turnRight}>
            <span aria-hidden="true">↻</span>
          </HoldButton>
        </div>
        <HoldButton code="Space" className="tc-fire" label={t.shoot}>
          <span className="tc-fire-dot" aria-hidden="true" />
          <span aria-hidden="true">{t.shoot}</span>
        </HoldButton>
      </div>
    </div>
  )
}

const clickStrength = 2.5
const water = new Plane(new Vector3(0, 1, 0), 0)
const meteorInterval = 10

type QualityProps = { level: number; onLevel?: (level: number) => void }

function FrameMonitor({ level, onLevel }: Required<QualityProps>) {
  const monitor = useMemo(createFrameMonitor, [])
  const { size, frameloop } = useThree()
  useEffect(() => {
    monitor.reset()
    document.addEventListener('visibilitychange', monitor.reset)
    return () => document.removeEventListener('visibilitychange', monitor.reset)
  }, [monitor, size, frameloop, level])
  useFrame((_, dt) => {
    if (frameloop !== 'always' || document.hidden) return
    const next = monitor.sample(dt, level)
    if (next !== level) onLevel(next)
  })
  return null
}

type EnvironmentProps = QualityProps & {
  game?: ReactNode
  position: ReturnType<typeof solarPosition>
  upscale: boolean
}

function Environment({ game, position, level, onLevel, upscale }: EnvironmentProps) {
  const quality = profiles[level]
  const { gl, camera, setFrameloop, invalidate, size, viewport } = useThree()
  const ratio = viewport.dpr * (upscale ? (game ? Math.max(0.72, quality.scale / 100) : quality.scale / 100) : 1)
  const width = Math.max(2, Math.floor(size.width * ratio))
  const height = Math.max(2, Math.floor(size.height * ratio))

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setFrameloop(entry.intersectionRatio > 0 ? 'always' : 'demand')
        if (entry.intersectionRatio > 0) invalidate()
      },
      { threshold: 0.001 },
    )
    observer.observe(gl.domElement)
    return () => observer.disconnect()
  }, [gl, setFrameloop, invalidate])

  const { sun, atmosphere } = useAtmosphere(position)
  const reflection = useFBO(quality.reflection, (quality.reflection * 4) / 7, {
    generateMipmaps: true,
    minFilter: LinearMipmapLinearFilter,
  })
  // NASA SVS, Moon Phase and Libration 2024, frame 0594 (https://svs.gsfc.nasa.gov/5187/)
  const moon = useTexture((process.env.NEXT_PUBLIC_BASE_PATH || '') + '/moon.jpg')
  const material = useRef<ShaderMaterial>(null!)
  const mirrorCamera = useMemo(() => new PerspectiveCamera(), [])
  const reflectionTime = useRef(0)
  const duration = useRef(1)
  const nextMeteor = useRef(0)
  const uniforms = useMemo(
    () => ({
      sun: { value: sun },
      atmosphere: { value: atmosphere },
      playing: { value: true },
      waveCount: { value: 17 },
      robot: { value: reflection.texture },
      robotScale: { value: 1 },
      reflection: { value: reflection.texture },
      sky: { value: makeSky() },
      moon: { value: moon },
      time: { value: 0 },
      meteorStart: { value: new Vector3() },
      meteorEnd: { value: new Vector3() },
      meteorProgress: { value: 1 },
      drops: { value: Array.from({ length: 12 }, () => new Vector4(0, 0, -10, 0)) },
      aspect: { value: 1 },
    }),
    [moon, sun, atmosphere, reflection],
  )

  useFrame(({ size }, dt) => {
    const u = material.current.uniforms
    u.waveCount.value = quality.waves
    u.time.value += Math.min(dt, 0.1)
    u.aspect.value = size.width / size.height
    const now = u.time.value
    u.meteorProgress.value += Math.min(dt, 0.1) / duration.current
    if (!nextMeteor.current) nextMeteor.current = now + meteorInterval * (0.22 + Math.random() * 0.4)
    if (now < nextMeteor.current) return
    nextMeteor.current = now + meteorInterval * (0.57 + Math.random() * 0.86)
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return

    // Pick a short diagonal in the visible sky, then anchor it in world space.
    const sign = Math.random() < 0.5 ? -1 : 1
    const x = (Math.random() - 0.5) * 0.8
    const y = 0.68 + Math.random() * 0.19
    const span = sign * Math.min(0.92, (0.58 + Math.random() * 0.36) / u.aspect.value)
    const start = u.meteorStart.value.set(x - span / 2, y, 0).unproject(camera).sub(camera.position).normalize()
    const end = u.meteorEnd.value
      .set(x + span / 2, y - (0.16 + Math.random() * 0.18), 0)
      .unproject(camera)
      .sub(camera.position)
      .normalize()
    if (end.y < 0.025 || start.y <= end.y) return
    u.meteorProgress.value = 0
    duration.current = 0.72 + Math.random() * 0.38
  })

  // Render the live arena from below the water plane. Update at 30 Hz
  // and reuse the shadow maps from the main camera's previous frame.
  useFrame(({ scene, camera, gl }, dt) => {
    if (!game || !(camera instanceof PerspectiveCamera)) return
    reflectionTime.current += dt
    if (reflectionTime.current < 1 / (quality.scale >= 80 ? 30 : 15)) return
    reflectionTime.current = 0
    const surface = scene.getObjectByName('water')
    if (!surface) return
    const target = gl.getRenderTarget(),
      alpha = gl.getClearAlpha(),
      auto = gl.shadowMap.autoUpdate
    mirrorCamera.copy(camera, false)
    mirrorCamera.position.y *= -1
    mirrorCamera.quaternion.x *= -1
    mirrorCamera.quaternion.z *= -1
    mirrorCamera.updateMatrixWorld()
    try {
      surface.visible = false
      gl.shadowMap.autoUpdate = false
      gl.setClearAlpha(0)
      gl.setRenderTarget(reflection)
      gl.clear()
      gl.render(scene, mirrorCamera)
    } finally {
      surface.visible = true
      gl.shadowMap.autoUpdate = auto
      gl.setClearAlpha(alpha)
      gl.setRenderTarget(target)
    }
  }, 0.5)

  useEffect(() => {
    const ray = new Raycaster()
    const hit = new Vector3()
    let last = -1,
      index = 0
    const canvas = gl.domElement
    function drop(x: number, y: number, strength: number) {
      const now = material.current.uniforms.time.value
      const bounds = canvas.getBoundingClientRect()
      ray.setFromCamera(
        new Vector2((2 * (x - bounds.left)) / bounds.width - 1, 1 - (2 * (y - bounds.top)) / bounds.height),
        camera,
      )
      if (!ray.ray.intersectPlane(water, hit) || hit.distanceTo(camera.position) > 90) return
      material.current.uniforms.drops.value[index++ % 12].set(hit.x, hit.z, now, strength)
      last = now
    }
    function disturb(e: PointerEvent) {
      if (canvas.closest('.robot-scene')?.querySelector('.play-hud')) return
      if (e.type === 'pointermove' && (e.buttons || material.current.uniforms.time.value - last < 0.085)) return
      drop(e.clientX, e.clientY, e.type === 'pointermove' ? 1 : clickStrength)
    }
    canvas.addEventListener('pointermove', disturb)
    canvas.addEventListener('pointerdown', disturb)
    return () => {
      canvas.removeEventListener('pointermove', disturb)
      canvas.removeEventListener('pointerdown', disturb)
      uniforms.sky.value.dispose()
    }
  }, [gl, camera, uniforms])

  return (
    <>
      <Suspense fallback={null}>
        {game}
        {onLevel && <FrameMonitor level={level} onLevel={onLevel} />}
      </Suspense>
      <mesh name="water" frustumCulled={false} renderOrder={-1}>
        <planeGeometry args={[2, 2]} />
        <shaderMaterial ref={material} {...{ uniforms, vertexShader, fragmentShader }} depthWrite={false} />
      </mesh>
      <SceneOutput
        playing={true}
        aoSamples={quality.ao}
        msaa={(hardware?.msaa ?? false) && quality.scale >= 80}
        width={width}
        height={height}
        levels={quality.bloom}
        upscale={upscale}
      />
    </>
  )
}

// Probe before mounting Canvas because Three throws during renderer
// construction when the browser disables WebGL.
function probeGraphics() {
  const context = document.createElement('canvas').getContext('webgl2', { antialias: false, alpha: false })
  if (!context) return null
  const supported = !!context.getExtension('EXT_color_buffer_float')
  const textureSize = context.getParameter(context.MAX_TEXTURE_SIZE)
  const samples = context.getInternalformatParameter(context.RENDERBUFFER, context.RGBA16F, context.SAMPLES)
  const msaa = samples?.some((n: number) => n >= 2) ?? false
  context.getExtension('WEBGL_lose_context')?.loseContext()
  return supported ? { textureSize, msaa } : null
}
const hardware = probeGraphics()

function fullDpr() {
  return Math.max(1, Math.min(1.6, window.devicePixelRatio || 1))
}

function initialQuality() {
  if (!hardware) return 0
  return startingLevel({
    cores: navigator.hardwareConcurrency,
    memory: (navigator as Navigator & { deviceMemory?: number }).deviceMemory,
    textureSize: hardware.textureSize,
    pixels: window.innerWidth * window.innerHeight * fullDpr() ** 2,
  })
}

type SceneProps = QualityProps & {
  game?: ReactNode
  position: ReturnType<typeof solarPosition>
  playing: boolean
  orbitTarget: Vector3
  onLevel?: (level: number) => void
  upscale: boolean
}

function Scene({ game, playing, position, level, onLevel, upscale, orbitTarget }: SceneProps) {
  const [dpr, setDpr] = useState(fullDpr)
  useEffect(() => {
    const update = () => setDpr(fullDpr())
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])
  const quality = profiles[level]
  if (!hardware) return null
  return (
    <Canvas
      flat
      shadows="percentage"
      dpr={upscale ? dpr : (dpr * quality.scale) / 100}
      gl={{ antialias: false, alpha: false, toneMappingExposure: 1.18 }}
      camera={{ position: [0, 0.82, 6], fov: 48, near: 0.05, far: 500 }}
      fallback={<div />}
    >
      <CameraRig locked={false} playing={playing} target={orbitTarget} />
      <Environment {...{ game, position, level, onLevel, upscale }} />
    </Canvas>
  )
}

type PlayComponent = Awaited<ReturnType<typeof import('./Play').prepare>>

export default function GameOverlay({ onClose }: { onClose: () => void }) {
  const { t } = useLanguage()
  const [autoLevel, setAutoLevel] = useState(initialQuality)
  const level = autoLevel
  const upscale = profiles[level].scale < 100
  const { position } = useSun(null)
  const scenePosition = position
  // Low late-afternoon light keeps the arena readable during overnight sessions.
  const fieldLight = position.up < 0.36 ? { east: -0.65, up: 0.36, north: 0.669 } : position

  const [Play, setPlay] = useState<PlayComponent>(null)
  const [playing, setPlaying] = useState(false)
  const [orbitTarget, setOrbitTarget] = useState(() => new Vector3(-0.38, 0.295, 1.31))
  const [loading, setLoading] = useState(true)
  const [failed, setFailed] = useState(false)
  const [status, report] = useState('')
  const command = useRef({ exit: false, reset: false })
  const [leaving, setLeaving] = useState(false)
  const leavingRef = useRef(false)
  const [attempt, setAttempt] = useState(0)
  const touch = useTouchDevice()

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setFailed(false)
    import('./Play')
      .then(module => module.prepare())
      .then(component => {
        if (cancelled || command.current.exit) return
        setPlay(() => component)
        setPlaying(true)
        setLoading(false)
      })
      .catch(error => {
        if (cancelled) return
        console.error(error)
        setFailed(true)
        setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [attempt])

  function finish(target?: Vector3) {
    if (target) setOrbitTarget(target)
    setPlaying(false)
    setLoading(false)
    report('')
    onClose()
  }

  function exit() {
    if (leavingRef.current) return
    leavingRef.current = true
    command.current.exit = true
    if (!playing) {
      onClose()
      return
    }
    setLeaving(true)
  }

  useEffect(() => {
    function escape(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault()
        exit()
      }
    }
    window.addEventListener('keydown', escape)
    return () => window.removeEventListener('keydown', escape)
  })

  const [ammo, target, lock] = status.split('|')
  const balls = ammo ? ammo.split(',') : []
  const targetLabel =
    !target || target === 'No target'
      ? t.game.noTarget
      : target === 'Red Hive'
        ? t.game.targetRedHive
        : target === 'Blue Hive'
          ? t.game.targetBlueHive
          : /^Flower \d+$/.test(target)
            ? target.replace('Flower', t.game.targetFlower)
            : target
  const lockLabel =
    lock === 'Locked' ? t.game.locked : lock === 'Tracking' ? t.game.tracking : lock === 'Empty' ? t.game.empty : lock
  const ballLabel = (kind: string) =>
    kind === 'Pollen' ? t.game.ballPollen : kind === 'Red' ? t.game.ballRed : kind === 'Blue' ? t.game.ballBlue : kind

  return (
    <div
      className={`game-overlay${leaving ? ' is-leaving' : ''}`}
      data-leaving={leaving}
      role="dialog"
      aria-modal="true"
      aria-label={t.game.aria}
    >
      {hardware ? (
        <>
          <div className="game-canvas">
            <Scene
              orbitTarget={orbitTarget}
              playing={playing}
              game={
                Play && (
                  <Play
                    orbitTarget={orbitTarget}
                    playing={playing}
                    command={command.current}
                    finish={finish}
                    report={report}
                    shadowSize={profiles[level].shadow * 2}
                    sunPosition={fieldLight}
                  />
                )
              }
              upscale={upscale}
              level={level}
              onLevel={setAutoLevel}
              position={scenePosition}
            />
          </div>
          <div className="play-hud">
            <div className="play-strip">
              {loading ? (
                t.game.loading
              ) : failed ? (
                <button type="button" onClick={() => setAttempt(value => value + 1)}>
                  {t.game.retry}
                </button>
              ) : status ? (
                <>
                  <strong>
                    {lockLabel} · {targetLabel}
                  </strong>
                  <span aria-label={t.game.ballsLabel}>
                    {Array.from({ length: 4 }, (_, index) => {
                      const kind = balls[index]
                      return <i key={index} title={kind ? ballLabel(kind) : ''} className={kind || undefined} />
                    })}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      command.current.reset = true
                    }}
                  >
                    {t.game.reset}
                  </button>
                </>
              ) : null}
              {!failed && (
                <button type="button" onClick={exit}>
                  {t.game.exit}
                </button>
              )}
            </div>
            {status && !loading && !failed && <div className="play-help">{t.game.help}</div>}
          </div>
          {touch && Play && !loading && !failed && <TouchControls t={t.game} />}
        </>
      ) : (
        <div className="game-error">
          <p>{t.game.webgl}</p>
          <button type="button" className="play-close" onClick={exit}>
            {t.game.exit}
          </button>
        </div>
      )}
    </div>
  )
}
