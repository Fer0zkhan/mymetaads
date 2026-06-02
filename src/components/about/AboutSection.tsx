import { motion } from 'framer-motion'
import { SectionTitle } from '../ui/SectionTitle'
import { ParallaxText } from '../ui/ParallaxText'
import { SectionDivider } from '../ui/SectionDivider'
import { SectionReveal } from '../ui/SectionReveal'
import { StatsGrid } from './StatsGrid'

const stagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
}

export function AboutSection() {
  return (
    <>
      <SectionReveal>
        <section id="about" className="relative py-24 md:py-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/70 via-primary/40 to-primary/70 pointer-events-none" />
          <ParallaxText text="META" className="absolute top-0 left-0 w-full pointer-events-none" speed={0.2} />

          <div className="relative z-10 max-w-7xl mx-auto px-6">
            <SectionTitle
              label="About"
              title="The Numbers Behind The Results"
              subtitle="We've helped 50+ brands turn Facebook and Instagram advertising into their most predictable and profitable revenue channel."
            />

            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
            >
              <StatsGrid />
            </motion.div>

            <motion.p
              className="mt-10 max-w-3xl mx-auto text-center text-secondary leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              We don't just run ads — we build full-funnel systems. From creative strategy
              to audience refinement to conversion optimization, every decision is backed by
              data and years of Meta Ads expertise.
            </motion.p>
          </div>
        </section>
      </SectionReveal>
      <SectionDivider />
    </>
  )
}
