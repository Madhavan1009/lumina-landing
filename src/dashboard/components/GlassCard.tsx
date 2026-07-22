import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { fadeUp } from './motion'

interface Props {
  children: ReactNode
  className?: string
  /** Enable the hover-lift + glow interaction. */
  interactive?: boolean
  /** Participate in a parent stagger container. */
  item?: boolean
}

/**
 * Frosted glass panel — the base surface for every card in the console.
 * Rounded 20px, subtle border + inner highlight, optional hover lift.
 */
export default function GlassCard({
  children,
  className = '',
  interactive = false,
  item = false,
}: Props) {
  return (
    <motion.div
      variants={item ? fadeUp : undefined}
      whileHover={
        interactive ? { y: -6, transition: { duration: 0.25 } } : undefined
      }
      className={`group relative overflow-hidden rounded-[20px] glass shadow-[0_8px_30px_-12px_rgba(0,0,0,0.6)] ${
        interactive
          ? 'transition-shadow duration-300 hover:border-white/20 hover:shadow-[0_20px_60px_-20px_rgba(99,102,241,0.45)]'
          : ''
      } ${className}`}
    >
      {/* top inner highlight */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
      {children}
    </motion.div>
  )
}
