import { Logo } from '../icons'

export default function DashFooter() {
  return (
    <footer className="mt-4 flex flex-col items-center justify-between gap-3 border-t border-white/[0.06] py-6 text-xs text-slate-500 sm:flex-row">
      <div className="flex items-center gap-2">
        <Logo className="h-5 w-5" />
        <span className="font-medium text-slate-400">Nebula AI</span>
        <span className="text-slate-600">· © 2026</span>
      </div>
      <div className="flex items-center gap-5">
        <a href="#" className="transition-colors hover:text-slate-300">Docs</a>
        <a href="#" className="transition-colors hover:text-slate-300">API status</a>
        <a href="#" className="transition-colors hover:text-slate-300">Privacy</a>
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px] shadow-emerald-400" />
          All systems operational
        </span>
      </div>
    </footer>
  )
}
