import { motion } from 'framer-motion'
import { SectionTitle } from '../ui/SectionTitle'
import { ParallaxText } from '../ui/ParallaxText'
import { SectionDivider } from '../ui/SectionDivider'
import { SectionReveal } from '../ui/SectionReveal'
import { ProcessCard } from './ProcessCard'
import { PROCESS_STEPS } from '../../utils/constants'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
}

export function ProcessSection() {
  return (
    <>
      <SectionReveal>
        <section id="process" className="relative py-24 md:py-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/70 via-primary/40 to-primary/70 pointer-events-none" />
          <ParallaxText text="PROCESS" className="absolute top-0 left-0 w-full pointer-events-none" speed={-0.15} />

          <div className="relative z-10 max-w-7xl mx-auto px-6">
            <SectionTitle
              label="How We Work"
              title="How We Scale Your Ad Account"
              subtitle="A proven 5-step system that transforms your Meta Ads from cost center into your highest-converting revenue channel."
            />

            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 md:gap-6"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
            >
              {PROCESS_STEPS.map((step) => (
                <ProcessCard
                  key={step.step}
                  step={step.step}
                  title={step.title}
                  description={step.description}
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
