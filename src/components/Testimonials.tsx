import { StarIcon } from './Icons'
import Reveal from './Reveal'

type Testimonial = {
  quote: string
  name: string
  role: string
  initials: string
  accent: string
}

const testimonials: Testimonial[] = [
  {
    quote:
      'Lumina is the first notes app that actually feels smart. It resurfaces ideas I forgot I had, right when they matter.',
    name: 'Sara Okafor',
    role: 'Product Designer',
    initials: 'SO',
    accent: 'from-indigo-500 to-blue-500',
  },
  {
    quote:
      'I moved my entire research workflow over in a weekend. The automatic linking alone has saved me hours every week.',
    name: 'Daniel Reyes',
    role: 'PhD Researcher',
    initials: 'DR',
    accent: 'from-purple-500 to-fuchsia-500',
  },
  {
    quote:
      'Our team finally has a shared brain that stays organized on its own. Onboarding new folks takes half the time now.',
    name: 'Mei Tanaka',
    role: 'Engineering Lead',
    initials: 'MT',
    accent: 'from-fuchsia-500 to-pink-500',
  },
  {
    quote:
      'The voice capture is uncanny. I ramble on a walk and come back to clean, filed, searchable notes. Magic.',
    name: 'James Whitfield',
    role: 'Startup Founder',
    initials: 'JW',
    accent: 'from-blue-500 to-indigo-500',
  },
]

export default function Testimonials() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Loved by <span className="gradient-text">thinkers everywhere</span>
          </h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
            Join over 100,000 people who trust Lumina with their best ideas.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={(i % 2) * 90} className="h-full">
            <figure
              className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg hover:shadow-slate-200/60 dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none dark:hover:border-white/20 dark:hover:bg-white/[0.05] dark:hover:shadow-none"
            >
              <div className="mb-4 flex gap-1 text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon key={i} className="h-4 w-4" />
                ))}
              </div>
              <blockquote className="flex-1 text-base leading-relaxed text-slate-700 dark:text-slate-200">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span
                  className={`flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br ${t.accent} text-sm font-bold text-white`}
                >
                  {t.initials}
                </span>
                <div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">
                    {t.name}
                  </div>
                  <div className="text-sm text-slate-500 dark:text-slate-400">{t.role}</div>
                </div>
              </figcaption>
            </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
