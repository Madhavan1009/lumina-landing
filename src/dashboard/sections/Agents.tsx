import { motion } from 'framer-motion'
import { agents } from '../data'
import type { Agent } from '../data'
import GlassCard from '../components/GlassCard'
import SectionHeader from '../components/SectionHeader'
import { stagger, viewport } from '../components/motion'
import { PlusIcon } from '../icons'

const dot: Record<Agent['status'], string> = {
  Online: 'bg-emerald-400',
  Idle: 'bg-amber-400',
  Training: 'bg-blue-400',
}
const dotText: Record<Agent['status'], string> = {
  Online: 'text-emerald-400',
  Idle: 'text-amber-400',
  Training: 'text-blue-400',
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2">
      <p className="text-[10px] uppercase tracking-wide text-slate-500">{label}</p>
      <p className="mt-0.5 text-sm font-semibold text-slate-200">{value}</p>
    </div>
  )
}

export default function Agents() {
  return (
    <section>
      <SectionHeader
        eyebrow="AI Agents"
        title="Your agent fleet"
        action={
          <button className="inline-flex items-center gap-1.5 rounded-lg brand-fill px-3 py-1.5 text-xs font-semibold text-white shadow-lg shadow-blue-500/20 transition-transform hover:scale-[1.03]">
            <PlusIcon className="h-3.5 w-3.5" strokeWidth={2.5} />
            New agent
          </button>
        }
      />

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3"
      >
        {agents.map((a) => (
          <GlassCard key={a.name} interactive item className="p-5">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${a.ring} text-sm font-bold text-white shadow-lg`}>
                  {a.initials}
                </div>
                {/* Glowing status indicator */}
                <span className="absolute -bottom-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#0b0b12]">
                  <span className="relative flex h-2.5 w-2.5">
                    {a.status === 'Online' && (
                      <span className={`absolute inline-flex h-full w-full animate-ping-slow rounded-full ${dot[a.status]}`} />
                    )}
                    <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${dot[a.status]} shadow-[0_0_8px_currentColor]`} />
                  </span>
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-white">{a.name}</p>
                <p className="truncate text-xs text-slate-500">{a.role}</p>
              </div>
              <span className={`inline-flex items-center gap-1 text-xs font-medium ${dotText[a.status]}`}>
                {a.status}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2">
              <Metric label="Model" value={a.model.replace('Claude ', '')} />
              <Metric label="Memory" value={a.memory} />
              <Metric label="Latency" value={a.latency} />
            </div>

            <div className="mt-3 flex items-center justify-between">
              <span className="text-xs text-slate-400">Accuracy</span>
              <span className="text-xs font-semibold text-slate-200">{a.accuracy}%</span>
            </div>
            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-teal-400"
                initial={{ width: 0 }}
                whileInView={{ width: `${a.accuracy}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </GlassCard>
        ))}
      </motion.div>
    </section>
  )
}
