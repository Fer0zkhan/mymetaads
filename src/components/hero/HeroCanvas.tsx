import { Canvas } from '@react-three/fiber'
import { Float, AdaptiveDpr, AdaptiveEvents } from '@react-three/drei'
import { Suspense } from 'react'
import { useScroll } from 'framer-motion'
import { GrowthObject } from './GrowthObject'
import { FloatingPanels } from './FloatingPanels'
import { ParticleField } from './ParticleField'

function Scene({ scrollProgress = 0 }: { scrollProgress?: number }) {
  return (
    <>
      <ambientLight intensity={0.2} />
      <directionalLight position={[5, 5, 5]} intensity={0.5} color="#3b82f6" />
      <directionalLight position={[-3, -2, 4]} intensity={0.3} color="#8b5cf6" />
      <pointLight position={[0, 3, 2]} intensity={0.8} color="#3b82f6" />
      <pointLight position={[-2, -3, 1]} intensity={0.4} color="#8b5cf6" />

      <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.5}>
        <GrowthObject scrollProgress={scrollProgress} />
      </Float>

      <FloatingPanels scrollProgress={scrollProgress} />
      <ParticleField />

      <mesh position={[0, -4, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[30, 30]} />
        <meshBasicMaterial color="#000" />
      </mesh>
    </>
  )
}

function LoadingFallback() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-black">
      <div className="w-16 h-16 border border-white/[0.05] rounded-full animate-pulse" />
    </div>
  )
}

export default function HeroCanvas() {
  const { scrollYProgress } = useScroll()

  return (
    <div className="absolute inset-0">
      <Suspense fallback={<LoadingFallback />}>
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
          <AdaptiveEvents />
          <Scene scrollProgress={scrollYProgress.get()} />
        </Canvas>
      </Suspense>
    </div>
  )
}
