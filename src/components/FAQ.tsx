import { useState } from 'react'
import { ChevronDown } from './Icons'
import Reveal from './Reveal'

type QA = { question: string; answer: string }

const faqs: QA[] = [
  {
    question: 'Is there really a free plan?',
    answer:
      'Yes. The Free plan is free forever and includes up to 500 notes, basic AI recall, and sync across two devices. No credit card required to start.',
  },
  {
    question: 'How does the AI actually work?',
    answer:
      'Lumina uses on-device and cloud models to understand the meaning of your notes. It suggests links between related ideas, generates summaries, and lets you search in plain language — all without you lifting a finger.',
  },
  {
    question: 'Is my data private and secure?',
    answer:
      'Absolutely. Your notes are end-to-end encrypted, which means only you can read them. We never sell your data and we never use your notes to train our models.',
  },
  {
    question: 'Can I use Lumina offline?',
    answer:
      'Yes. You can capture and edit notes offline, and everything syncs automatically the moment you reconnect. Your workspace stays available on every device.',
  },
  {
    question: 'What happens if I cancel?',
    answer:
      'You keep access until the end of your billing period, then your account drops to the Free plan. Your notes are never deleted — you can export everything at any time.',
  },
  {
    question: 'Do you offer discounts for students or teams?',
    answer:
      'We offer 50% off Pro for verified students and educators, plus volume pricing for larger teams. Reach out to our sales team and we’ll get you set up.',
  },
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section
      id="faq"
      className="scroll-mt-20 border-t border-slate-200 bg-slate-100/60 py-20 dark:border-white/5 dark:bg-white/[0.02] sm:py-28"
    >
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <Reveal className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Frequently asked <span className="gradient-text">questions</span>
          </h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
            Everything you need to know before you get started.
          </p>
        </Reveal>

        <div className="mt-12 space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = open === i
            return (
              <Reveal key={faq.question} delay={i * 60}>
              <div
                className={`overflow-hidden rounded-xl border transition-colors duration-300 ${
                  isOpen
                    ? 'border-indigo-300 bg-indigo-50/60 dark:border-indigo-500/30 dark:bg-white/[0.04]'
                    : 'border-slate-200 bg-white dark:border-white/10 dark:bg-white/[0.02]'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left"
                >
                  <span className="text-base font-semibold text-slate-900 dark:text-white">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-indigo-600 transition-transform duration-300 dark:text-indigo-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
