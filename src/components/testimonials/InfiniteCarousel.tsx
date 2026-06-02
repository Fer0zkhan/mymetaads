import { motion } from 'framer-motion'
import { TESTIMONIALS } from '../../utils/constants'
import { TestimonialCard } from './TestimonialCard'

interface InfiniteCarouselProps {
  direction?: 'left' | 'right'
}

export function InfiniteCarousel({ direction = 'left' }: InfiniteCarouselProps) {
  const duplicated = [...TESTIMONIALS, ...TESTIMONIALS, ...TESTIMONIALS]

  return (
    <div className="relative overflow-hidden">
      <motion.div
        className="flex gap-5"
        animate={{
          x: direction === 'left' ? ['0%', '-33.333%'] : ['-33.333%', '0%'],
        }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: 'loop',
            duration: 50,
            ease: 'linear',
          },
        }}
      >
        {duplicated.map((testimonial, i) => (
          <TestimonialCard key={i} testimonial={testimonial} />
        ))}
      </motion.div>
    </div>
  )
}
