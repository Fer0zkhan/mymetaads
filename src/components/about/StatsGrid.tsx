import { GlassCard } from '../ui/GlassCard'
import { AnimatedCounter } from './AnimatedCounter'
import { STATS } from '../../utils/constants'

export function StatsGrid() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
      {STATS.map((stat, i) => (
        <GlassCard key={i} className="text-center p-6 md:p-8">
          <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-2">
            <AnimatedCounter
              value={stat.value}
              suffix={stat.suffix}
              prefix={stat.prefix}
            />
          </div>
          <p className="text-sm text-secondary font-medium">{stat.label}</p>
        </GlassCard>
      ))}
    </div>
  )
}
