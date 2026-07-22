import type { Variants } from 'framer-motion'

// Shared entrance choreography. Sections fade + rise into view;
// children stagger for a polished cascade.
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
}

export const stagger: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
}

// Standard viewport trigger — animate once, a little before fully visible.
export const viewport = { once: true, amount: 0.2 } as const
