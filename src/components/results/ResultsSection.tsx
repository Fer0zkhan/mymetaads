import { motion } from 'framer-motion'
import { SectionTitle } from '../ui/SectionTitle'
import { ParallaxText } from '../ui/ParallaxText'
import { SectionDivider } from '../ui/SectionDivider'
import { SectionReveal } from '../ui/SectionReveal'
import { KPIMetric } from './KPIMetric'
import { RESULTS } from '../../utils/constants'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
}

export function ResultsSection() {
  return (
    <>
      <SectionReveal>
        <section id="results" className="relative py-24 md:py-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/70 via-primary/40 to-primary/70 pointer-events-none" />
          <ParallaxText text="RESULTS" className="absolute top-0 left-0 w-full pointer-events-none" speed={0.15} />

          <div className="relative z-10 max-w-7xl mx-auto px-6">
            <SectionTitle
              label="Proven Track Record"
              title="Proven Results"
              subtitle="Real numbers from real campaigns. We don't just promise results — we deliver them consistently."
            />

            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
            >
              {RESULTS.map((result, i) => (
                <KPIMetric
                  key={i}
                  value={result.value}
                  suffix={result.suffix}
                  label={result.label}
                  prefix={result.prefix}
                />
              ))}
            </motion.div>
          </div>
        </section>
      </SectionReveal>
      <SectionDivider />
    </>
  )
}
