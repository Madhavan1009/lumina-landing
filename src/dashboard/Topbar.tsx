import { SearchIcon, BellIcon, ChevronDown, ChevronUpDown, MenuIcon } from './icons'

interface Props {
  onMenu: () => void
}

export default function Topbar({ onMenu }: Props) {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-white/[0.06] bg-[#0a0a0f]/70 px-4 backdrop-blur-2xl lg:px-6">
      {/* Mobile menu */}
      <button
        onClick={onMenu}
        className="grid h-9 w-9 place-items-center rounded-lg text-slate-400 hover:bg-white/[0.06] hover:text-white lg:hidden"
        aria-label="Open menu"
      >
        <MenuIcon className="h-5 w-5" />
      </button>

      {/* Workspace switcher */}
      <button className="hidden items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] py-2 pl-2 pr-3 text-sm transition-colors hover:bg-white/[0.06] sm:flex">
        <span className="grid h-6 w-6 place-items-center rounded-md brand-fill text-[11px] font-bold text-white">
          A
        </span>
        <span className="font-medium text-slate-200">Acme AI</span>
        <ChevronUpDown className="h-4 w-4 text-slate-500" />
      </button>

      {/* Search */}
      <div className="relative flex-1 max-w-md">
        <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
        <input
          type="text"
          placeholder="Search documents, agents, projects…"
          className="h-10 w-full rounded-xl border border-white/[0.08] bg-white/[0.03] pl-10 pr-16 text-sm text-slate-200 placeholder:text-slate-500 outline-none transition-colors focus:border-emerald-500/40 focus:bg-white/[0.05]"
        />
        <kbd className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded-md border border-white/10 bg-white/[0.05] px-1.5 py-0.5 text-[10px] font-medium text-slate-400 sm:block">
          ⌘K
        </kbd>
      </div>

      <div className="ml-auto flex items-center gap-2">
        {/* Notifications */}
        <button
          className="relative grid h-10 w-10 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-slate-300 transition-colors hover:bg-white/[0.06]"
          aria-label="Notifications"
        >
          <BellIcon className="h-[18px] w-[18px]" />
          <span className="absolute right-2.5 top-2.5 flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping-slow rounded-full bg-rose-400" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-rose-500" />
          </span>
        </button>

        {/* Profile */}
        <button className="flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] py-1.5 pl-1.5 pr-2.5 transition-colors hover:bg-white/[0.06]">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-emerald-500 to-cyan-500 text-xs font-bold text-white">
            MA
          </span>
          <span className="hidden text-left leading-tight sm:block">
            <span className="block text-xs font-semibold text-white">
              Maya Arora
            </span>
            <span className="block text-[10px] text-slate-500">Admin</span>
          </span>
          <ChevronDown className="hidden h-4 w-4 text-slate-500 sm:block" />
        </button>
      </div>
    </header>
  )
}
