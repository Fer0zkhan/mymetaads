import { useTransform, useScroll } from 'framer-motion'
import { motion } from 'framer-motion'

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll()

  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-[60] h-[2px] origin-left"
      style={{
        scaleX,
        background:
          'linear-gradient(90deg, #3b82f6 0%, #8b5cf6 50%, #06b6d4 100%)',
      }}
    />
  )
}
