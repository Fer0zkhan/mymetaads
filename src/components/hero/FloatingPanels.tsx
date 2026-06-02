import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const BASE_PANELS = [
  { position: [-3.5, 1.5, -2], rotation: [0.2, 0.3, 0.1], scale: [1.2, 0.8, 0.05], color: '#3b82f6' },
  { position: [3.2, -1.8, -1.5], rotation: [-0.15, -0.2, 0.05], scale: [1, 0.7, 0.05], color: '#8b5cf6' },
  { position: [-2.8, -2.5, -3], rotation: [0.1, -0.4, 0.15], scale: [1.4, 0.9, 0.05], color: '#06b6d4' },
  { position: [4, 2.2, -2.5], rotation: [-0.25, 0.35, -0.1], scale: [0.9, 0.6, 0.05], color: '#3b82f6' },
]

interface FloatingPanelsProps {
  scrollProgress?: number
}

export function FloatingPanels({ scrollProgress = 0 }: FloatingPanelsProps) {
  const groupRef = useRef<THREE.Group>(null)
  const panelRefs = useRef<(THREE.Mesh | null)[]>([])

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    const s = Math.max(0, Math.min(1, scrollProgress))

    BASE_PANELS.forEach((_, i) => {
      const mesh = panelRefs.current[i]
      if (!mesh) return
      const base = BASE_PANELS[i]
      const spread = 1 + s * 1.5
      mesh.position.x = base.position[0] * spread + Math.sin(t * 0.5 + i * 2) * 0.3
      mesh.position.y = base.position[1] * spread + Math.sin(t * 0.3 + i * 3) * 0.3
      mesh.position.z = base.position[2] - s * 0.8
      mesh.rotation.x = base.rotation[0] + Math.sin(t * 0.4 + i) * 0.1
      mesh.rotation.y = base.rotation[1] + Math.cos(t * 0.3 + i * 2) * 0.1
      mesh.rotation.z += Math.sin(t * 0.2 + i * 1.5) * 0.001

      const material = mesh.material as THREE.MeshPhysicalMaterial
      material.opacity = 0.08 + s * 0.04
    })
  })

  return (
    <group ref={groupRef}>
      {BASE_PANELS.map((panel, i) => (
        <mesh
          key={i}
          ref={(el) => { panelRefs.current[i] = el }}
          position={panel.position as [number, number, number]}
          rotation={panel.rotation as [number, number, number]}
          scale={panel.scale as [number, number, number]}
        >
          <planeGeometry args={[1, 1]} />
          <meshPhysicalMaterial
            color={panel.color}
            transparent
            opacity={0.08}
            metalness={0.5}
            roughness={0.2}
            side={THREE.DoubleSide}
            emissive={panel.color}
            emissiveIntensity={0.05}
          />
          <mesh
            position={[0, 0, 0.01]}
            scale={[0.92, 0.88, 1]}
          >
            <planeGeometry args={[1, 1]} />
            <meshBasicMaterial
              color="#000"
              transparent
              opacity={0.6}
            />
          </mesh>
        </mesh>
      ))}
    </group>
  )
}
