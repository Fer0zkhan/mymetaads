import { Canvas } from '@react-three/fiber'
import { AdaptiveDpr } from '@react-three/drei'
import { ParticleField } from './ParticleField'
import { AmbientScene } from '../background/AmbientScene'
import { FloatingBrandIcons } from '../background/FloatingBrandIcons'

function Scene() {
  return (
    <>
      <ambientLight intensity={0.25} />
      <directionalLight position={[5, 5, 5]} intensity={0.4} color="#3b82f6" />
      <directionalLight position={[-3, -2, 4]} intensity={0.2} color="#8b5cf6" />
      <pointLight position={[0, 3, 2]} intensity={0.6} color="#3b82f6" />
      <pointLight position={[-2, -3, 1]} intensity={0.3} color="#8b5cf6" />

      <ParticleField />
      <FloatingBrandIcons />
      <AmbientScene />
    </>
  )
}

export default function PersistentHeroBg() {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 6], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        style={{ background: 'transparent' }}
      >
        <AdaptiveDpr pixelated />
        <Scene />
      </Canvas>
    </div>
  )
}
