import { motion } from 'framer-motion'

interface Point {
  label: string
  value: number // 0-100
}

interface Props {
  data: Point[]
}

/** Animated horizontal accuracy bars — one row per agent. */
export default function PerformanceBars({ data }: Props) {
  return (
    <div className="flex flex-col gap-4 pt-1">
      {data.map((d, i) => (
        <div key={d.label} className="flex items-center gap-3">
          <span className="w-16 shrink-0 text-xs font-medium text-slate-400">
            {d.label}
          </span>
          <div className="relative h-2.5 flex-1 overflow-hidden rounded-full bg-white/[0.06]">
            <motion.div
              className="absolute inset-y-0 left-0 rounded-full brand-fill"
              initial={{ width: 0 }}
              whileInView={{ width: `${d.value}%` }}
              viewport={{ once: true }}
              transition={{
                duration: 1.1,
                delay: i * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
            />
          </div>
          <span className="w-10 shrink-0 text-right text-xs font-semibold tabular-nums text-slate-300">
            {d.value}%
          </span>
        </div>
      ))}
    </div>
  )
}
