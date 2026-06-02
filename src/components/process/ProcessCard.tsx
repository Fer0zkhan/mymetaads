import { useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { cn } from '../../utils/cn'

interface ProcessCardProps {
  step: number
  title: string
  description: string
  className?: string
}

export function ProcessCard({ step, title, description, className }: ProcessCardProps) {
  const ref = useRef<HTMLDivElement>(null)

  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const rotateX = useSpring(y, { stiffness: 300, damping: 30 })
  const rotateY = useSpring(x, { stiffness: 300, damping: 30 })

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2

    x.set((e.clientX - centerX) / 20)
    y.set((e.clientY - centerY) / -20)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      className={cn(
        'glass rounded-2xl p-8 md:p-10 relative overflow-hidden group cursor-default',
        'glass-hover',
        className,
      )}
      style={{ rotateX, rotateY, perspective: 1000 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 50, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <div className="absolute -top-6 -right-1 text-[100px] font-bold text-primary/[0.03] select-none leading-none">
        {String(step).padStart(2, '0')}
      </div>

      <div className="relative z-10">
        <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-bold mb-6">
          {step}
        </span>

        <h3 className="text-xl md:text-2xl font-bold text-primary mb-3">
          {title}
        </h3>

        <p className="text-sm text-secondary leading-relaxed">
          {description}
        </p>
      </div>

      <div className="absolute inset-0 bg-gradient-to-r from-accent/[0.02] to-accent-purple/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
    </motion.div>
  )
}
