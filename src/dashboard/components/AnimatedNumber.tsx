import { useEffect, useRef, useState } from 'react'
import { animate, useInView } from 'framer-motion'

interface Props {
  value: number
  format?: (n: number) => string
  suffix?: string
  duration?: number
  className?: string
}

/**
 * Counts up from 0 → value once scrolled into view.
 * Uses framer-motion's `animate` (rAF-driven) for a smooth easeOut ramp.
 */
export default function AnimatedNumber({
  value,
  format = (n) => Math.round(n).toLocaleString('en-US'),
  suffix = '',
  duration = 1.6,
  className = '',
}: Props) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(v),
    })
    return () => controls.stop()
  }, [inView, value, duration])

  return (
    <span ref={ref} className={className}>
      {format(display)}
      {suffix}
    </span>
  )
}
