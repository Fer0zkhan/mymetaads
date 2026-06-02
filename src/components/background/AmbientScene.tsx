import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const startTime = performance.now()

const SHAPES = [
  { type: 'icosahedron', position: [-6, 2, -8], scale: 0.6, color: '#3b82f6', speed: 0.08 },
  { type: 'octahedron', position: [7, -3, -7], scale: 0.5, color: '#8b5cf6', speed: 0.06 },
  { type: 'dodecahedron', position: [-5, -4, -9], scale: 0.7, color: '#06b6d4', speed: 0.04 },
  { type: 'icosahedron', position: [6, 5, -6], scale: 0.4, color: '#3b82f6', speed: 0.1 },
  { type: 'octahedron', position: [-7, -1, -10], scale: 0.55, color: '#8b5cf6', speed: 0.07 },
]

const GEOMETRIES: Record<string, THREE.BufferGeometry> = {
  icosahedron: new THREE.IcosahedronGeometry(1, 0),
  octahedron: new THREE.OctahedronGeometry(1, 0),
  dodecahedron: new THREE.DodecahedronGeometry(1, 0),
}

export function AmbientScene() {
  const groupRef = useRef<THREE.Group>(null)
  const meshRefs = useRef<(THREE.Mesh | null)[]>([])

  useFrame(() => {
    const t = (performance.now() - startTime) / 1000

    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.02) * 0.1
      groupRef.current.rotation.x = Math.sin(t * 0.015) * 0.05
    }

    meshRefs.current.forEach((mesh, i) => {
      if (!mesh) return
      const shape = SHAPES[i]
      if (!shape) return
      mesh.rotation.x += shape.speed * 0.01
      mesh.rotation.y += shape.speed * 0.015
      mesh.position.y += Math.sin(t * shape.speed + i * 2) * 0.002
    })
  })

  return (
    <group ref={groupRef}>
      {SHAPES.map((shape, i) => (
        <mesh
          key={i}
          ref={(el) => { meshRefs.current[i] = el }}
          geometry={GEOMETRIES[shape.type]}
          position={shape.position as [number, number, number]}
          scale={shape.scale}
        >
          <meshPhysicalMaterial
            color={shape.color}
            transparent
            opacity={0.04}
            metalness={0.8}
            roughness={0.2}
            wireframe
            emissive={shape.color}
            emissiveIntensity={0.02}
          />
        </mesh>
      ))}
    </group>
  )
}
