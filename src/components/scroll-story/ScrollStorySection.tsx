import { useRef, useState } from 'react'
import { motion, useScroll, useMotionValueEvent } from 'framer-motion'
import { PhoneFrame } from './PhoneFrame'
import { SectionReveal } from '../ui/SectionReveal'
import { useMediaQuery } from '../../hooks/useMediaQuery'

const STEP_THRESHOLDS = [0, 0.2, 0.4, 0.6, 0.8, 1.01]

export function ScrollStorySection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isMobile = useMediaQuery('(max-width: 768px)')
  const [currentStep, setCurrentStep] = useState(0)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    for (let i = STEP_THRESHOLDS.length - 2; i >= 0; i--) {
      if (latest >= STEP_THRESHOLDS[i] && latest < STEP_THRESHOLDS[i + 1]) {
        setCurrentStep(i)
        return
      }
    }
  })

  return (
    <SectionReveal>
      <section
        id="scroll-story"
        ref={containerRef}
        className="relative h-[500vh]"
      >
        <div className={`sticky top-0 left-0 w-full h-screen overflow-hidden ${isMobile ? 'pt-16' : ''}`}>
          {!isMobile && <div className="absolute inset-0 bg-gradient-to-b from-primary/30 via-transparent to-primary/30 pointer-events-none" />}

          <div className="absolute inset-0 flex items-center">
            <div className="w-full max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="flex justify-center md:justify-end">
                <PhoneFrame currentStep={currentStep} isMobile={isMobile} />
              </div>

              <div className="flex flex-col justify-center pointer-events-none">
                <motion.div
                  key={`step-info-${currentStep}`}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
                >
                  <p className="text-xs text-accent font-medium tracking-[0.2em] uppercase mb-3">
                    Step {currentStep + 1}
                  </p>
                  <h3 className="text-3xl md:text-4xl font-bold text-primary leading-tight mb-4">
                    {['Your Ads Go Here', 'We Analyze & Optimize', 'Research → Strategy → Launch', 'Leads & Revenue Pour Out', 'Predictable, Scalable Growth'][currentStep]}
                  </h3>
                  <p className="text-base text-secondary leading-relaxed max-w-sm">
                    {['Every dollar you spend enters our system.', 'Data-driven decisions in real-time.', 'Our 5-step system refines every campaign.', 'High-intent leads at a fraction of the cost.', 'Systems that scale without breaking ROAS.'][currentStep]}
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SectionReveal>
  )
}
