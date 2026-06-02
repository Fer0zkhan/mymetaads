import { motion } from 'framer-motion'
import { SectionTitle } from '../ui/SectionTitle'
import { ParallaxText } from '../ui/ParallaxText'
import { SectionReveal } from '../ui/SectionReveal'
import { ContactForm } from './ContactForm'
import { SITE } from '../../utils/constants'

export function ContactSection() {
  return (
    <SectionReveal>
      <section id="contact" className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/70 via-primary/40 to-primary/70 pointer-events-none" />
        <ParallaxText text="CONTACT" className="absolute top-0 left-0 w-full pointer-events-none" speed={0.1} />

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <SectionTitle
            label="Let's Talk"
            title="Ready to Scale Your Revenue?"
            subtitle="Book a strategy call and let's build a Meta Ads system that delivers predictable, measurable growth."
          />

          <ContactForm />

          <motion.div
            className="mt-16 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <p className="text-sm text-tertiary">
              Or email us at{' '}
              <a href={`mailto:${SITE.email}`} className="text-accent hover:text-blue-400 transition-colors">
                {SITE.email}
              </a>
            </p>
          </motion.div>
        </div>
      </section>
    </SectionReveal>
  )
}
