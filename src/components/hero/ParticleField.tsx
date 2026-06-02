import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface ParticleFieldProps {
  count?: number
}

const seededRandom = (() => {
  let seed = 12345
  const a = 1664525
  const c = 1013904223
  const m = 4294967296
  return () => {
    seed = (a * seed + c) % m
    return seed / m
  }
})()

export function ParticleField({ count = 2000 }: ParticleFieldProps) {
  const pointsRef = useRef<THREE.Points>(null)

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)
    const color1 = new THREE.Color('#3b82f6')
    const color2 = new THREE.Color('#8b5cf6')

    for (let i = 0; i < count; i++) {
      const radius = 8 + seededRandom() * 12
      const theta = seededRandom() * Math.PI * 2
      const phi = Math.acos(2 * seededRandom() - 1)

      pos[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
      pos[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
      pos[i * 3 + 2] = radius * Math.cos(phi)

      const mixedColor = color1.clone().lerp(color2, seededRandom())
      col[i * 3] = mixedColor.r
      col[i * 3 + 1] = mixedColor.g
      col[i * 3 + 2] = mixedColor.b
    }

    return [pos, col]
  }, [count])

  useFrame(() => {
    if (!pointsRef.current) return
    const positions = pointsRef.current.geometry.attributes.position
    const array = positions.array as Float32Array

    const angle = 0.001
    const cos = Math.cos(angle)
    const sin = Math.sin(angle)

    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      const x = array[i3]
      const z = array[i3 + 2]

      array[i3] = x * cos - z * sin
      array[i3 + 2] = x * sin + z * cos
    }

    positions.needsUpdate = true
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
          count={count}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        vertexColors
        transparent
        opacity={0.6}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  )
}
