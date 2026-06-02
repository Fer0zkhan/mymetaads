import { useRef } from 'react'
import { TorusKnot } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface GrowthObjectProps {
  scrollProgress?: number
}

export function GrowthObject({ scrollProgress = 0 }: GrowthObjectProps) {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame(({ clock }) => {
    if (!meshRef.current) return
    const t = clock.getElapsedTime()
    const s = Math.max(0, Math.min(1, scrollProgress))

    meshRef.current.rotation.x = Math.sin(t * 0.15 + s * 2) * 0.3
    meshRef.current.rotation.y += 0.005 + s * 0.015
    meshRef.current.position.y = Math.sin(t * 0.3 + s * 3) * (0.15 + s * 0.35)
    meshRef.current.position.z = -s * 0.5

    const material = meshRef.current.material as THREE.MeshPhysicalMaterial
    material.emissiveIntensity = 0.15 + s * 0.5
  })

  return (
    <TorusKnot
      ref={meshRef}
      args={[1.2, 0.4, 128, 32]}
      position={[0, 0, 0]}
    >
      <meshPhysicalMaterial
        color="#3b82f6"
        metalness={0.9}
        roughness={0.1}
        transparent
        opacity={0.9}
        envMapIntensity={1.5}
        clearcoat={0.3}
        emissive="#3b82f6"
        emissiveIntensity={0.15}
      />
    </TorusKnot>
  )
}
