import { motion } from 'framer-motion'
import { documents } from '../data'
import type { Doc } from '../data'
import GlassCard from '../components/GlassCard'
import SectionHeader from '../components/SectionHeader'
import { stagger, viewport } from '../components/motion'

const statusStyle: Record<Doc['status'], string> = {
  Completed: 'bg-emerald-500/10 text-emerald-400 ring-emerald-500/20',
  Processing: 'bg-amber-500/10 text-amber-400 ring-amber-500/20',
  Queued: 'bg-slate-500/10 text-slate-400 ring-slate-500/20',
}

function CheckRow({ label, done }: { label: string; done: boolean }) {
  return (
    <div className="flex items-center gap-1.5 text-xs">
      <span
        className={`grid h-4 w-4 place-items-center rounded-full ${
          done ? 'bg-emerald-500/20 text-emerald-400' : 'bg-white/[0.06] text-slate-600'
        }`}
      >
        {done ? (
          <svg viewBox="0 0 24 24" className="h-2.5 w-2.5" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
            <path d="m5 12 5 5L20 7" />
          </svg>
        ) : (
          <span className="h-1 w-1 rounded-full bg-current" />
        )}
      </span>
      <span className={done ? 'text-slate-300' : 'text-slate-500'}>{label}</span>
    </div>
  )
}

export default function KnowledgeBase() {
  return (
    <section>
      <SectionHeader
        eyebrow="Knowledge Base"
        title="Uploaded documents"
        action={
          <button className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-white/[0.06]">
            View all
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
        {documents.map((d) => {
          const Icon = d.icon
          return (
            <GlassCard key={d.name} interactive item className="p-5">
              <div className="flex items-start gap-3">
                <div className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ring-1 ${d.color}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-white" title={d.name}>
                    {d.name}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {d.type} · {d.size}
                  </p>
                </div>
                <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ring-1 ${statusStyle[d.status]}`}>
                  {d.status}
                </span>
              </div>

              {/* Chunk count + embedding progress */}
              <div className="mt-4 flex items-center justify-between text-xs">
                <span className="text-slate-400">
                  <span className="font-semibold text-slate-200">{d.chunks.toLocaleString()}</span> chunks
                </span>
                <span className="tabular-nums text-slate-400">{d.progress}%</span>
              </div>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                <motion.div
                  className="h-full rounded-full brand-fill"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${d.progress}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>

              <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 border-t border-white/[0.06] pt-3">
                <CheckRow label="Embedding completed" done={d.progress === 100} />
                <CheckRow label="Vector DB synced" done={d.synced} />
              </div>

              {/* Owner + last-updated column */}
              <div className="mt-3 flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full brand-fill text-[10px] font-bold text-white">
                    {d.owner
                      .split(' ')
                      .map((p) => p[0])
                      .join('')}
                  </span>
                  <span className="truncate text-xs text-slate-400" title={d.owner}>
                    {d.owner}
                  </span>
                </div>
                <span className="shrink-0 whitespace-nowrap text-[11px] text-slate-500">
                  {d.updated}
                </span>
              </div>
            </GlassCard>
          )
        })}
      </motion.div>
    </section>
  )
}
