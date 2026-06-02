import { useRef, type ReactNode } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

interface SectionRevealProps {
  children: ReactNode
  className?: string
}

export function SectionReveal({ children, className = '' }: SectionRevealProps) {
  const ref = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const scaleY = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0.97, 1, 1, 0.97])
  const opacity = useTransform(scrollYProgress, [0, 0.12, 0.88, 1], [0.6, 1, 1, 0.6])

  return (
    <div ref={ref} className={className}>
      <motion.div
        style={{ scaleY, opacity, transformOrigin: 'top center' }}
      >
        {children}
      </motion.div>
    </div>
  )
}
