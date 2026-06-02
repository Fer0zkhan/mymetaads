import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { MagneticButton } from '../ui/MagneticButton'

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.85])
  const opacity = useTransform(scrollYProgress, [0, 0.4], [1, 0])
  const y = useTransform(scrollYProgress, [0, 0.5], [0, -80])

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative w-full h-screen min-h-[600px] max-h-[900px] flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-primary/20 via-transparent to-primary/60 pointer-events-none" />

      <motion.div
        className="relative z-10 max-w-4xl mx-auto px-6 text-center"
        style={{ scale, opacity, y }}
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <span className="inline-block text-xs font-medium tracking-[0.25em] uppercase text-accent mb-6">
            Premium Meta Advertising
          </span>
        </motion.div>

        <motion.h1
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-primary leading-[1.1] tracking-tight"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
        >
          We Turn Ad Spend Into{' '}
          <span className="text-gradient">Predictable Revenue</span>
        </motion.h1>

        <motion.p
          className="mt-6 text-lg md:text-xl text-secondary max-w-2xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        >
          Data-driven Facebook and Instagram ad strategies that consistently
          deliver 4x+ ROAS for e-commerce, SaaS, and service businesses.
        </motion.p>

        <motion.div
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <MagneticButton variant="primary" href="#contact">
            Book Strategy Call
          </MagneticButton>
          <MagneticButton variant="secondary" href="#results">
            View Results
          </MagneticButton>
        </motion.div>
      </motion.div>
    </section>
  )
}
