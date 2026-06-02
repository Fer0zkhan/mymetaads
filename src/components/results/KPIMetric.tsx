import { AnimatedCounter } from '../about/AnimatedCounter'

interface KPIMetricProps {
  value: number
  suffix: string
  label: string
  prefix?: string
}

export function KPIMetric({ value, suffix, label, prefix = '' }: KPIMetricProps) {
  return (
    <div className="glass rounded-2xl p-8 md:p-10 text-center glass-hover glow">
      <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-gradient-blue mb-3">
        <AnimatedCounter value={value} suffix={suffix} prefix={prefix} duration={2.5} />
      </div>
      <p className="text-sm text-secondary font-medium uppercase tracking-wider">{label}</p>
    </div>
  )
}
