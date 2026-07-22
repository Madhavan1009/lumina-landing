import { motion } from 'framer-motion'
import { PlusIcon, SparkIcon } from '../icons'

export default function Hero() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden rounded-[24px] border border-white/[0.08] p-8 sm:p-10 lg:p-12"
    >
      {/* Animated gradient wash */}
      <div className="absolute inset-0 brand-animate opacity-90" />
      <div className="absolute inset-0 bg-[#0a0a0f]/40" />
      {/* Grain / vignette + floating blobs */}
      <div className="pointer-events-none absolute -left-16 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-cyan-400/30 blur-3xl animate-blob-drift" />
      <div className="pointer-events-none absolute -right-10 -top-10 h-56 w-56 rounded-full bg-fuchsia-500/30 blur-3xl animate-blob-drift [animation-delay:-6s]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,transparent_40%,rgba(10,10,15,0.6))]" />

      <div className="relative max-w-2xl">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white backdrop-blur">
          <SparkIcon className="h-3.5 w-3.5" />
          Nebula v2.4 · Vector search is now 3× faster
        </span>

        <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
          Build AI Applications
          <br />
          <span className="bg-gradient-to-r from-white via-cyan-100 to-white bg-clip-text text-transparent">
            Faster
          </span>
        </h1>

        <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-200/90 sm:text-lg">
          Manage documents, AI agents, workflows and analytics from one
          workspace.
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <button className="group inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 shadow-xl shadow-black/20 transition-transform hover:scale-[1.03]">
            <PlusIcon className="h-4 w-4" strokeWidth={2.5} />
            New AI Project
          </button>
          <button className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur transition-colors hover:bg-white/20">
            View documentation
          </button>
        </div>
      </div>
    </motion.section>
  )
}
