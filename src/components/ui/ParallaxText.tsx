import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

interface ParallaxTextProps {
  text: string
  className?: string
  speed?: number
}

export function ParallaxText({ text, className = '', speed = 0.3 }: ParallaxTextProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [speed * 100, speed * -100])

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.p
        className="text-[12vw] font-bold text-white/[0.04] leading-none select-none pointer-events-none"
        style={{ y }}
      >
        {text}
      </motion.p>
    </div>
  )
}
