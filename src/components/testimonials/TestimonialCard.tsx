import { cn } from '../../utils/cn'
import { ReelCard } from './ReelCard'
import type { Testimonial } from '../../utils/constants'

interface TestimonialCardProps {
  testimonial: Testimonial
  className?: string
}

export function TestimonialCard({ testimonial, className }: TestimonialCardProps) {
  return (
    <ReelCard
      testimonial={testimonial}
      className={cn(className)}
    />
  )
}
