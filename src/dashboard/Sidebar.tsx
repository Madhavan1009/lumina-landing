import { useState } from 'react'
import {
  Logo,
  DashboardIcon,
  ProjectsIcon,
  KnowledgeIcon,
  DocsIcon,
  AgentsIcon,
  AnalyticsIcon,
  SettingsIcon,
  RocketIcon,
} from './icons'

const nav = [
  { label: 'Dashboard', icon: DashboardIcon, badge: null },
  { label: 'AI Projects', icon: ProjectsIcon, badge: '48' },
  { label: 'Knowledge Base', icon: KnowledgeIcon, badge: null },
  { label: 'Documents', icon: DocsIcon, badge: null },
  { label: 'Agents', icon: AgentsIcon, badge: '26' },
  { label: 'Analytics', icon: AnalyticsIcon, badge: null },
  { label: 'Settings', icon: SettingsIcon, badge: null },
]

interface Props {
  open: boolean
  onClose: () => void
}

export default function Sidebar({ open, onClose }: Props) {
  const [active, setActive] = useState('Dashboard')

  return (
    <>
      {/* Mobile scrim */}
      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-white/[0.06] bg-[#0b0b12]/80 backdrop-blur-2xl transition-transform duration-300 lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Logo */}
        <div className="flex h-16 items-center gap-2.5 px-5">
          <Logo className="h-9 w-9" />
          <div className="leading-tight">
            <p className="text-[15px] font-bold tracking-tight text-white">
              Nebula
            </p>
            <p className="text-[11px] font-medium text-slate-500">AI Console</p>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 space-y-1 px-3 py-4">
          <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-widest text-slate-600">
            Workspace
          </p>
          {nav.map(({ label, icon: Icon, badge }) => {
            const isActive = active === label
            return (
              <button
                key={label}
                onClick={() => {
                  setActive(label)
                  onClose()
                }}
                className={`group relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-white'
                    : 'text-slate-400 hover:bg-white/[0.04] hover:text-slate-200'
                }`}
              >
                {isActive && (
                  <span className="absolute inset-0 rounded-xl border border-white/10 bg-gradient-to-r from-emerald-500/20 via-teal-500/15 to-cyan-500/10" />
                )}
                {isActive && (
                  <span className="absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-full brand-fill" />
                )}
                <Icon
                  className={`relative h-[18px] w-[18px] ${
                    isActive ? 'text-emerald-300' : ''
                  }`}
                />
                <span className="relative flex-1 text-left">{label}</span>
                {badge && (
                  <span className="relative rounded-full bg-white/[0.06] px-2 py-0.5 text-[10px] font-semibold text-slate-300">
                    {badge}
                  </span>
                )}
              </button>
            )
          })}
        </nav>

        {/* Upgrade card */}
        <div className="p-3">
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-emerald-600/20 via-teal-600/10 to-transparent p-4">
            <div className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full bg-emerald-500/30 blur-2xl" />
            <div className="relative flex items-center gap-2 text-white">
              <RocketIcon className="h-4 w-4 text-cyan-300" />
              <p className="text-sm font-semibold">Nebula Pro</p>
            </div>
            <p className="relative mt-1.5 text-xs leading-relaxed text-slate-400">
              Unlock unlimited agents & 10M vectors.
            </p>
            <button className="relative mt-3 w-full rounded-lg brand-fill py-2 text-xs font-semibold text-white shadow-lg shadow-blue-500/20 transition-transform hover:scale-[1.02]">
              Upgrade plan
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}
