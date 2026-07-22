import { ArrowRight } from './Icons'
import Reveal from './Reveal'

export default function CTA() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-indigo-200 bg-gradient-to-br from-indigo-500/15 via-purple-500/10 to-fuchsia-500/15 px-6 py-16 text-center dark:border-white/10 dark:from-indigo-600/20 dark:via-purple-600/15 dark:to-fuchsia-600/20 sm:px-16 sm:py-20">
          {/* Glows */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/4 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-indigo-500/30 blur-[100px]" />
            <div className="absolute right-1/4 bottom-0 h-64 w-64 translate-x-1/2 rounded-full bg-fuchsia-500/30 blur-[100px]" />
          </div>

          <Reveal className="relative">
            <h2 className="mx-auto max-w-2xl text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
              Start thinking in <span className="gradient-text">light</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-slate-700 dark:text-slate-300">
              Join over 100,000 people who’ve made Lumina their second brain. Free to start — no
              credit card needed.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="#pricing"
                className="gradient-accent group inline-flex w-full items-center justify-center gap-2 rounded-full px-8 py-4 text-base font-semibold text-white shadow-lg shadow-indigo-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/50 hover:brightness-110 sm:w-auto"
              >
                Get Started Free
                <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a
                href="#features"
                className="inline-flex w-full items-center justify-center rounded-full border border-slate-300 bg-white/70 px-8 py-4 text-base font-semibold text-slate-900 backdrop-blur transition-all duration-300 hover:bg-white dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:bg-white/10 sm:w-auto"
              >
                Explore features
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
