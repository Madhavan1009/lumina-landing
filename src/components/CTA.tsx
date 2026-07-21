import { ArrowRight } from './Icons'

export default function CTA() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-indigo-600/20 via-purple-600/15 to-fuchsia-600/20 px-6 py-16 text-center sm:px-16 sm:py-20">
          {/* Glows */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/4 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-indigo-500/30 blur-[100px]" />
            <div className="absolute right-1/4 bottom-0 h-64 w-64 translate-x-1/2 rounded-full bg-fuchsia-500/30 blur-[100px]" />
          </div>

          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Start thinking in <span className="gradient-text">light</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-slate-300">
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
                className="inline-flex w-full items-center justify-center rounded-full border border-white/15 bg-white/5 px-8 py-4 text-base font-semibold text-white backdrop-blur transition-all duration-300 hover:bg-white/10 sm:w-auto"
              >
                Explore features
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
