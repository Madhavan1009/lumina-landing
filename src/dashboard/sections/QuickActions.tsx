import { motion } from 'framer-motion'
import GlassCard from '../components/GlassCard'
import { fadeUp, stagger, viewport } from '../components/motion'
import {
  UploadIcon,
  PlusIcon,
  BrainIcon,
  WorkflowIcon,
  RocketIcon,
} from '../icons'
import type { ComponentType, SVGProps } from 'react'

interface Action {
  label: string
  hint: string
  icon: ComponentType<SVGProps<SVGSVGElement>>
  accent: string
  primary?: boolean
}

const actions: Action[] = [
  { label: 'Upload Documents', hint: 'PDF, DOCX, CSV…', icon: UploadIcon, accent: 'from-violet-500 to-purple-600' },
  { label: 'Create Agent', hint: 'From template', icon: PlusIcon, accent: 'from-blue-500 to-indigo-600' },
  { label: 'Train Knowledge Base', hint: 'Re-embed sources', icon: BrainIcon, accent: 'from-cyan-500 to-blue-500' },
  { label: 'Run Workflow', hint: '6 automations', icon: WorkflowIcon, accent: 'from-fuchsia-500 to-pink-600' },
  { label: 'Deploy', hint: 'Push to prod', icon: RocketIcon, accent: 'from-emerald-500 to-teal-500', primary: true },
]

export default function QuickActions() {
  return (
    <GlassCard className="p-6">
      <h3 className="mb-5 text-base font-semibold text-white">Quick actions</h3>
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        className="grid grid-cols-1 gap-3"
      >
        {actions.map((a) => {
          const Icon = a.icon
          return (
            <motion.button
              key={a.label}
              variants={fadeUp}
              whileHover={{ x: 4 }}
              className={`group flex items-center gap-3 rounded-xl border px-3.5 py-3 text-left transition-colors ${
                a.primary
                  ? 'border-white/10 bg-gradient-to-r from-emerald-500/15 to-teal-500/5 hover:from-emerald-500/25'
                  : 'border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.05]'
              }`}
            >
              <span className={`grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br ${a.accent} shadow-lg transition-transform group-hover:scale-105`}>
                <Icon className="h-5 w-5 text-white" strokeWidth={2} />
              </span>
              <span className="flex-1">
                <span className="block text-sm font-semibold text-white">{a.label}</span>
                <span className="block text-xs text-slate-500">{a.hint}</span>
              </span>
              <svg viewBox="0 0 24 24" className="h-4 w-4 text-slate-600 transition-transform group-hover:translate-x-1 group-hover:text-slate-300" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <path d="m9 6 6 6-6 6" />
              </svg>
            </motion.button>
          )
        })}
      </motion.div>
    </GlassCard>
  )
}
