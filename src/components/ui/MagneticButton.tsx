import { useRef, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'

interface MagneticButtonProps {
  children: ReactNode
  onClick?: () => void
  href?: string
  variant?: 'primary' | 'secondary' | 'ghost'
  className?: string
  type?: 'button' | 'submit'
}

export function MagneticButton({
  children,
  onClick,
  href,
  variant = 'primary',
  className,
  type = 'button',
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    ref.current.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`
  }

  const handleMouseLeave = () => {
    if (!ref.current) return
    ref.current.style.transform = 'translate(0px, 0px)'
  }

  const baseClasses = cn(
    'relative inline-flex items-center gap-2 px-8 py-4 rounded-full font-medium text-sm tracking-wide transition-all duration-300 cursor-pointer overflow-hidden group',
    variant === 'primary' && 'bg-accent text-white hover:bg-blue-500 hover:shadow-[0_0_30px_rgba(59,130,246,0.3)]',
    variant === 'secondary' && 'glass glass-hover text-primary',
    variant === 'ghost' && 'text-secondary hover:text-primary',
    className,
  )

  const content = (
    <>
      <span className="relative z-10">{children}</span>
      {variant === 'primary' && (
        <span className="absolute inset-0 bg-gradient-to-r from-accent to-accent-purple opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      )}
    </>
  )

  const motionProps = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const },
  }

  if (href) {
    return (
      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={baseClasses}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        {...motionProps}
      >
        <div ref={ref} className="contents">{content}</div>
      </motion.a>
    )
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      className={baseClasses}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      {...motionProps}
    >
      <div ref={ref} className="contents">{content}</div>
    </motion.button>
  )
}
