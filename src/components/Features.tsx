import type { ComponentType, SVGProps } from 'react'
import {
  SparkleIcon,
  SearchIcon,
  LinkIcon,
  SyncIcon,
  ShieldIcon,
  VoiceIcon,
} from './Icons'
import Reveal from './Reveal'

type Feature = {
  icon: ComponentType<SVGProps<SVGSVGElement>>
  title: string
  description: string
}

const features: Feature[] = [
  {
    icon: SparkleIcon,
    title: 'AI that understands',
    description:
      'Lumina reads your notes and suggests connections, summaries, and next steps — like a thinking partner that never forgets.',
  },
  {
    icon: SearchIcon,
    title: 'Instant recall',
    description:
      'Ask a question in plain language and get the exact note, quote, or idea you need — even if you only half-remember it.',
  },
  {
    icon: LinkIcon,
    title: 'Automatic links',
    description:
      'Related thoughts connect themselves. Watch a living knowledge graph grow from everything you capture.',
  },
  {
    icon: VoiceIcon,
    title: 'Voice to note',
    description:
      'Speak your mind on the go. Lumina transcribes, cleans up, and files voice memos in seconds.',
  },
  {
    icon: SyncIcon,
    title: 'Real-time sync',
    description:
      'Your notes stay perfectly in sync across desktop, web, and mobile — online or off. Pick up right where you left off.',
  },
  {
    icon: ShieldIcon,
    title: 'Private by design',
    description:
      'End-to-end encryption keeps your ideas yours. We can’t read them, and we never train on your data.',
  },
]

export default function Features() {
  return (
    <section id="features" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Everything you need to <span className="gradient-text">think clearly</span>
          </h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
            Powerful features that stay out of your way — until the moment you need them.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, description }, i) => (
            <Reveal key={title} delay={(i % 3) * 90} className="h-full">
              <div className="group relative h-full overflow-hidden rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-400 hover:shadow-lg hover:shadow-slate-200/60 dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none dark:hover:border-indigo-500/40 dark:hover:bg-white/[0.05] dark:hover:shadow-none">
                <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-indigo-500/0 blur-2xl transition-all duration-500 group-hover:bg-indigo-500/20" />
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/10 to-purple-600/10 text-indigo-600 ring-1 ring-inset ring-slate-200 transition-transform duration-300 group-hover:scale-110 dark:from-indigo-500/20 dark:to-purple-600/20 dark:text-indigo-300 dark:ring-white/10">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-slate-900 dark:text-white">{title}</h3>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
