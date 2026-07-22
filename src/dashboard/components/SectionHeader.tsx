import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { fadeUp, viewport } from './motion'

interface Props {
  eyebrow: string
  title: string
  action?: ReactNode
}

/** Consistent header row above each dashboard section. */
export default function SectionHeader({ eyebrow, title, action }: Props) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      className="mb-5 flex items-end justify-between gap-4"
    >
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest brand-text">
          {eyebrow}
        </p>
        <h2 className="mt-1 text-xl font-bold tracking-tight text-white sm:text-2xl">
          {title}
        </h2>
      </div>
      {action}
    </motion.div>
  )
}
