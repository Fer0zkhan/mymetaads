import { motion } from 'framer-motion'

interface SectionTitleProps {
  label?: string
  title: string
  subtitle?: string
}

export function SectionTitle({ label, title, subtitle }: SectionTitleProps) {
  return (
    <motion.div
      className="text-center mb-16 md:mb-24"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {label && (
        <span className="inline-block text-xs font-medium tracking-[0.2em] uppercase text-accent mb-4">
          {label}
        </span>
      )}
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-lg text-secondary max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
