import { useRef, useMemo, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useGravityStore } from '../../store/gravityStore'

const ICONS = [
  { file: '/facebook.svg' },
  { file: '/insta.svg' },
  { file: '/whatsapp-business.svg' },
  { file: '/meta.svg' },
]

const mouseRef = { x: 0, y: 0 }

function randomPos() {
  return [
    (Math.random() - 0.5) * 10,
    (Math.random() - 0.5) * 7,
    -2 - Math.random() * 4,
  ] as [number, number, number]
}

const SIZE = 128

function loadTexture(url: string) {
  const canvas = document.createElement('canvas')
  canvas.width = SIZE
  canvas.height = SIZE
  const ctx = canvas.getContext('2d')!
  const texture = new THREE.CanvasTexture(canvas)
  const img = new Image()
  img.crossOrigin = 'anonymous'
  img.onload = () => {
    ctx.clearRect(0, 0, SIZE, SIZE)
    const s = Math.min(SIZE / img.width, SIZE / img.height) * 0.7
    const x = (SIZE - img.width * s) / 2
    const y = (SIZE - img.height * s) / 2
    ctx.drawImage(img, x, y, img.width * s, img.height * s)
    texture.needsUpdate = true
  }
  img.src = url
  return texture
}

const _vec = new THREE.Vector3()

function BrandIcon({ file }: { file: string }) {
  const groupRef = useRef<THREE.Group>(null)
  const texture = useMemo(() => loadTexture(file), [file])
  const camera = useThree((s) => s.camera)
  const base = useRef(new THREE.Vector3(...randomPos()))
  const target = useRef(base.current.clone())
  const phase = useRef(Math.random() * Math.PI * 2)
  const startTime = useRef(performance.now())
  const hovering = useRef(false)
  const scale = useRef(0.6)
  const vy = useRef(0)
  const falling = useRef(false)
  const originalPos = useRef(base.current.clone())

  useFrame((_, delta) => {
    if (!groupRef.current) return

    const active = useGravityStore.getState().active
    const t = (performance.now() - startTime.current) / 1000 + phase.current
    const bottomY = -(6 - base.current.z) * Math.tan(25 * Math.PI / 180) + 0.5

    _vec.copy(base.current)
    _vec.project(camera)
    const ndx = _vec.x
    const ndy = _vec.y
    const dist = Math.sqrt((ndx - mouseRef.x) ** 2 + (ndy - mouseRef.y) ** 2)

    if (active) {
      if (!falling.current) {
        falling.current = true
        vy.current = 0
        hovering.current = false
      }

      vy.current += 20 * delta
      base.current.y -= vy.current * delta
      if (base.current.y < bottomY) {
        base.current.y = bottomY
        vy.current = 0
      }

      if (dist < 0.15) {
        if (!hovering.current) {
          hovering.current = true
          target.current.x = (Math.random() - 0.5) * 10
          target.current.z = -2 - Math.random() * 4
          target.current.y = bottomY
        }
        scale.current = 0.75
      } else {
        hovering.current = false
        scale.current = 0.6
      }

      base.current.x += (target.current.x - base.current.x) * 0.02
      base.current.z += (target.current.z - base.current.z) * 0.02
    } else {
      if (falling.current) {
        falling.current = false
        vy.current = 0
        hovering.current = false
        target.current.copy(originalPos.current)
      }

      if (dist < 0.15) {
        if (!hovering.current) {
          hovering.current = true
          target.current.set(...randomPos())
        }
        scale.current = 0.75
      } else {
        hovering.current = false
        scale.current = 0.6
      }

      base.current.lerp(target.current, 0.02)
    }

    groupRef.current.position.x = base.current.x + Math.sin(t * 0.35) * 0.2
    groupRef.current.position.y = active ? base.current.y : base.current.y + Math.cos(t * 0.3 + 1) * 0.2
    groupRef.current.position.z = base.current.z
    groupRef.current.rotation.z = Math.sin(t * 0.25) * 0.05
    groupRef.current.scale.setScalar(scale.current)
  })

  return (
    <group ref={groupRef}>
      <mesh>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial map={texture} transparent side={THREE.DoubleSide} />
      </mesh>
    </group>
  )
}

export function FloatingBrandIcons() {
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseRef.x = (e.clientX / window.innerWidth) * 2 - 1
      mouseRef.y = -(e.clientY / window.innerHeight) * 2 + 1
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <>
      {ICONS.map((icon, i) => (
        <BrandIcon key={i} file={icon.file} />
      ))}
    </>
  )
}
