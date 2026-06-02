import { motion, useInView } from 'framer-motion'
import { useRef, useEffect } from 'react'
import { useGravityStore } from '../../store/gravityStore'
import { SITE } from '../../utils/constants'

export function Footer() {
  const triggerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(triggerRef, { margin: '-100px' })

  useEffect(() => {
    useGravityStore.setState({ active: isInView })
  }, [isInView])

  return (
    <footer className="relative overflow-hidden border-t border-theme">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/70 via-primary/40 to-primary/70 pointer-events-none" />
      <div className="py-20 md:py-28 text-center px-6">
        <p className="text-xs font-medium tracking-[0.3em] uppercase text-accent mb-6">Let's Build Something Great</p>
        <div ref={triggerRef}>
          <motion.h2
            className="text-[clamp(2.5rem,10vw,8rem)] font-bold text-primary leading-[0.85] tracking-[-0.04em]"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <span className="text-gradient block">Scale Your</span>
            <span className="block">Revenue</span>
          </motion.h2>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div>
            <h3 className="text-lg font-bold text-gradient mb-3">{SITE.name}</h3>
            <p className="text-sm text-tertiary leading-relaxed">
              Premium Meta Ads agency specializing in scaling businesses through high-ROAS Facebook and Instagram advertising.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-medium text-primary mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2">
              {['About', 'Process', 'Results', 'Testimonials', 'Contact'].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="text-sm text-tertiary hover:text-accent transition-colors"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-sm font-medium text-primary mb-4">Contact</h4>
            <p className="text-sm text-tertiary">{SITE.email}</p>
          </div>
        </div>

        <div className="pt-8 border-t border-theme text-center">
          <p className="text-xs text-tertiary">
            &copy; {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
