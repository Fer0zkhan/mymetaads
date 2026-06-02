import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'
import type { Testimonial } from '../../utils/constants'

interface ReelCardProps {
  testimonial: Testimonial
  className?: string
}

export function ReelCard({ testimonial, className }: ReelCardProps) {
  const isVideo = testimonial.type === 'video'

  return (
    <motion.div
      className={cn(
        'glass rounded-2xl overflow-hidden flex-shrink-0 group cursor-pointer',
        'w-[220px] md:w-[260px]',
        className,
      )}
      whileHover={{ y: -6, transition: { duration: 0.3 } }}
    >
      <div
        className={cn(
          'relative overflow-hidden',
          'aspect-[9/16]',
        )}
      >
        <div className={`absolute inset-0 bg-gradient-to-br ${testimonial.gradient || 'from-accent to-accent-purple'}`}>
          <div className="absolute inset-0 bg-black/10" />
        </div>

        {isVideo && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <svg className="w-6 h-6 text-white ml-1" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>
        )}

        {!isVideo && (
          <div className="absolute top-3 left-3 glass rounded-lg px-2 py-1">
            <span className="text-[10px] font-medium text-primary">Text</span>
          </div>
        )}

        <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/60 via-black/20 to-transparent">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-7 h-7 rounded-full bg-white/30 flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0">
              {testimonial.avatar}
            </div>
            <div className="text-white text-[11px] leading-tight">
              <p className="font-semibold">{testimonial.name}</p>
              <p className="opacity-70 truncate">{testimonial.title}</p>
            </div>
          </div>
          <p className="text-white/80 text-[11px] leading-relaxed line-clamp-3">
            "{testimonial.quote}"
          </p>
        </div>
      </div>

      <div className="px-3 py-3 flex items-center gap-2">
        <div className="flex-1 min-w-0">
          <p className="text-[10px] text-tertiary uppercase tracking-wider">Before</p>
          <p className="text-xs text-secondary line-through truncate">{testimonial.before}</p>
        </div>
        <svg className="w-3.5 h-3.5 text-green-500 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
        <div className="flex-1 min-w-0 text-right">
          <p className="text-[10px] text-green-500 uppercase tracking-wider">After</p>
          <p className="text-xs text-green-400 font-semibold truncate">{testimonial.after}</p>
        </div>
      </div>
    </motion.div>
  )
}
