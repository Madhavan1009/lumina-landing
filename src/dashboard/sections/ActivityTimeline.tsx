import { motion } from 'framer-motion'
import { activity } from '../data'
import type { Activity } from '../data'
import GlassCard from '../components/GlassCard'
import { fadeUp, stagger, viewport } from '../components/motion'
import {
  UploadIcon,
  SparkIcon,
  ChatIcon,
  WorkflowIcon,
  DatabaseIcon,
} from '../icons'
import type { ComponentType, SVGProps } from 'react'

const meta: Record<
  Activity['kind'],
  { icon: ComponentType<SVGProps<SVGSVGElement>>; color: string }
> = {
  upload: { icon: UploadIcon, color: 'text-violet-300 bg-violet-500/15 ring-violet-500/25' },
  embedding: { icon: SparkIcon, color: 'text-cyan-300 bg-cyan-500/15 ring-cyan-500/25' },
  agent: { icon: ChatIcon, color: 'text-blue-300 bg-blue-500/15 ring-blue-500/25' },
  workflow: { icon: WorkflowIcon, color: 'text-fuchsia-300 bg-fuchsia-500/15 ring-fuchsia-500/25' },
  database: { icon: DatabaseIcon, color: 'text-emerald-300 bg-emerald-500/15 ring-emerald-500/25' },
}

export default function ActivityTimeline() {
  return (
    <GlassCard className="p-6">
      <div className="mb-5 flex items-center justify-between">
        <h3 className="text-base font-semibold text-white">Activity timeline</h3>
        <span className="flex items-center gap-1.5 text-xs text-slate-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px] shadow-emerald-400" />
          Live
        </span>
      </div>

      <motion.ol
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        className="relative"
      >
        {/* vertical rail */}
        <span className="absolute left-[19px] top-2 bottom-2 w-px bg-gradient-to-b from-emerald-500/40 via-white/10 to-transparent" />

        {activity.map((a) => {
          const { icon: Icon, color } = meta[a.kind]
          return (
            <motion.li
              key={a.title + a.time}
              variants={fadeUp}
              className="relative flex gap-4 pb-5 last:pb-0"
            >
              <span className={`relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full ring-1 ${color} backdrop-blur`}>
                <Icon className="h-[18px] w-[18px]" />
              </span>
              <div className="min-w-0 flex-1 pt-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-white">{a.title}</p>
                  <span className="shrink-0 text-xs text-slate-500">{a.time}</span>
                </div>
                <p className="mt-0.5 truncate text-xs text-slate-400">{a.detail}</p>
              </div>
            </motion.li>
          )
        })}
      </motion.ol>
    </GlassCard>
  )
}
