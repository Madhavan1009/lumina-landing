import type { ReactNode } from 'react'
import { useReveal } from '../hooks/useReveal'

type RevealProps = {
  children: ReactNode
  /** Extra classes for the wrapper (e.g. `h-full` for grid cells). */
  className?: string
  /** Stagger delay in milliseconds, applied only while animating in. */
  delay?: number
}

/**
 * Fades and lifts its children into view on first scroll. Wrap section blocks
 * or individual grid cards; pass an incrementing `delay` to stagger a group.
 * Honors reduced-motion via useReveal (content appears with no transition).
 */
export default function Reveal({ children, className = '', delay = 0 }: RevealProps) {
  const { ref, visible } = useReveal<HTMLDivElement>()

  return (
    <div
      ref={ref}
      style={{ transitionDelay: visible ? `${delay}ms` : '0ms' }}
      className={`transition-all duration-700 ease-out motion-reduce:transition-none ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  )
}
