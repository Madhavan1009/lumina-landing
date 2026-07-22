import type { ComponentType, SVGProps } from 'react'
import { CaptureIcon, OrganizeIcon, RecallIcon } from './Icons'
import Reveal from './Reveal'

type Step = {
  icon: ComponentType<SVGProps<SVGSVGElement>>
  title: string
  description: string
}

const steps: Step[] = [
  {
    icon: CaptureIcon,
    title: 'Capture anything',
    description:
      'Jot a thought, dictate a memo, or clip from the web. Lumina takes it in instantly, from any device.',
  },
  {
    icon: OrganizeIcon,
    title: 'Let AI organize',
    description:
      'Notes are tagged, linked, and filed automatically. No folders to maintain, no structure to babysit.',
  },
  {
    icon: RecallIcon,
    title: 'Recall in a flash',
    description:
      'Ask a question and Lumina surfaces exactly what you need, with the context that makes it useful.',
  },
]

export default function HowItWorks() {
  return (
    <section
      id="how"
      className="scroll-mt-20 border-y border-slate-200 bg-slate-100/60 py-20 dark:border-white/5 dark:bg-white/[0.02] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            How <span className="gradient-text">Lumina</span> works
          </h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
            From scattered thoughts to a second brain in three simple steps.
          </p>
        </Reveal>

        <div className="relative mt-16 grid grid-cols-1 gap-10 md:grid-cols-3">
          {/* Connector line (desktop) */}
          <div className="pointer-events-none absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent dark:via-white/10 md:block" />

          {steps.map(({ icon: Icon, title, description }, i) => (
            <Reveal key={title} delay={i * 120} className="relative flex flex-col items-center text-center">
              <div className="relative mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-white/10 dark:bg-[#0a0a0f] dark:shadow-none">
                <span className="gradient-accent absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full text-sm font-bold text-white shadow-lg shadow-indigo-500/30">
                  {i + 1}
                </span>
                <Icon className="h-7 w-7 text-indigo-600 dark:text-indigo-300" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-slate-900 dark:text-white">{title}</h3>
              <p className="max-w-xs text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
