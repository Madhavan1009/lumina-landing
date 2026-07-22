import { ArrowRight, PlayIcon, SparkleIcon, CheckIcon } from './Icons'

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Ambient glows */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-10rem] h-[30rem] w-[30rem] -translate-x-1/2 rounded-full bg-indigo-500/20 blur-[120px] animate-pulse-glow dark:bg-indigo-600/20" />
        <div className="absolute right-[-6rem] top-40 h-72 w-72 rounded-full bg-fuchsia-500/20 blur-[100px] animate-pulse-glow dark:bg-fuchsia-600/20" />
      </div>

      <div className="mx-auto max-w-7xl px-5 pb-16 pt-16 sm:px-8 sm:pt-24 lg:pb-28">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex animate-fade-up items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-4 py-1.5 text-sm text-slate-600 backdrop-blur dark:border-white/10 dark:bg-white/5 dark:text-slate-300" style={{ animationDelay: '0ms' }}>
            <SparkleIcon className="h-4 w-4 text-indigo-500 dark:text-indigo-400" />
            <span>Now with AI-powered recall</span>
          </div>

          <h1 className="animate-fade-up text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-900 dark:text-white sm:text-6xl lg:text-7xl" style={{ animationDelay: '80ms' }}>
            The notes app that{' '}
            <span className="gradient-text">thinks with you</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl animate-fade-up text-lg leading-relaxed text-slate-600 dark:text-slate-400 sm:text-xl" style={{ animationDelay: '160ms' }}>
            Lumina captures your ideas, connects them automatically, and surfaces the right
            thought at the right moment — so your best thinking is always within reach.
          </p>

          <div className="mt-9 flex animate-fade-up flex-col items-center justify-center gap-3 sm:flex-row" style={{ animationDelay: '240ms' }}>
            <a
              href="#pricing"
              className="gradient-accent group inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/40 hover:brightness-110 sm:w-auto"
            >
              Get Started Free
              <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#how"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-3.5 text-base font-semibold text-slate-900 shadow-sm transition-all duration-300 hover:bg-slate-100 dark:border-white/15 dark:bg-white/5 dark:text-white dark:shadow-none dark:backdrop-blur dark:hover:bg-white/10 sm:w-auto"
            >
              <PlayIcon className="h-5 w-5" />
              Watch demo
            </a>
          </div>

          <p className="mt-5 animate-fade-up text-sm text-slate-500" style={{ animationDelay: '320ms' }}>
            No credit card required · Free forever plan
          </p>
        </div>

        {/* Mock app screenshot — intentionally dark in both themes (product UI) */}
        <div className="relative mx-auto mt-16 max-w-5xl animate-fade-up" style={{ animationDelay: '400ms' }}>
          <div className="pointer-events-none absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-r from-indigo-500/30 to-purple-600/30 blur-2xl" />
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d15] shadow-2xl shadow-black/30 ring-1 ring-black/5 dark:shadow-black/50">
            {/* Window bar */}
            <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.03] px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-red-400/80" />
              <span className="h-3 w-3 rounded-full bg-yellow-400/80" />
              <span className="h-3 w-3 rounded-full bg-green-400/80" />
              <div className="ml-4 hidden flex-1 rounded-md bg-white/5 px-3 py-1 text-xs text-slate-500 sm:block">
                lumina.app / workspace
              </div>
            </div>

            {/* App body */}
            <div className="grid grid-cols-1 gap-0 sm:grid-cols-[220px_1fr]">
              {/* Sidebar */}
              <div className="hidden flex-col gap-1 border-r border-white/10 bg-white/[0.02] p-4 sm:flex">
                <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Workspace
                </div>
                {['Daily notes', 'Product ideas', 'Meeting log', 'Reading list', 'Research'].map(
                  (item, i) => (
                    <div
                      key={item}
                      className={`rounded-lg px-3 py-2 text-sm ${
                        i === 1
                          ? 'bg-indigo-500/15 font-medium text-indigo-200'
                          : 'text-slate-400'
                      }`}
                    >
                      {item}
                    </div>
                  ),
                )}
              </div>

              {/* Editor */}
              <div className="p-6 sm:p-8">
                <div className="mb-1 text-xs text-slate-500">Product ideas</div>
                <h3 className="mb-4 text-xl font-bold text-white">
                  Q3 launch — feature brainstorm
                </h3>
                <div className="space-y-3 text-sm leading-relaxed text-slate-400">
                  <p>
                    Users want faster capture. Explore a{' '}
                    <span className="rounded bg-indigo-500/15 px-1 text-indigo-200">
                      global hotkey
                    </span>{' '}
                    that opens a floating note anywhere.
                  </p>
                  <div className="flex items-start gap-2">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-500/20 text-green-400">
                      <CheckIcon className="h-3.5 w-3.5" />
                    </span>
                    <span>Auto-link related notes on save</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-500/20 text-green-400">
                      <CheckIcon className="h-3.5 w-3.5" />
                    </span>
                    <span>Voice memos with instant transcription</span>
                  </div>
                </div>

                {/* AI suggestion card */}
                <div className="mt-6 rounded-xl border border-indigo-500/20 bg-gradient-to-br from-indigo-500/10 to-purple-600/5 p-4">
                  <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-indigo-300">
                    <SparkleIcon className="h-4 w-4" />
                    Lumina AI
                  </div>
                  <p className="text-sm text-slate-300">
                    I found 3 related notes from last quarter's retro. Want me to summarize the
                    recurring themes?
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
