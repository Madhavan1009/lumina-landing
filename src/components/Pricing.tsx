import { useState } from 'react'
import { CheckIcon } from './Icons'
import Reveal from './Reveal'

type Tier = {
  name: string
  blurb: string
  monthly: number
  yearly: number
  features: string[]
  cta: string
  featured?: boolean
}

const tiers: Tier[] = [
  {
    name: 'Free',
    blurb: 'For getting your thoughts organized.',
    monthly: 0,
    yearly: 0,
    features: ['Up to 500 notes', 'Basic AI recall', '2 devices synced', 'Web & mobile apps'],
    cta: 'Start for free',
  },
  {
    name: 'Pro',
    blurb: 'For individuals who live in their notes.',
    monthly: 12,
    yearly: 9,
    features: [
      'Unlimited notes',
      'Advanced AI recall & summaries',
      'Unlimited devices',
      'Voice transcription',
      'Automatic linking',
      'Priority support',
    ],
    cta: 'Start Pro trial',
    featured: true,
  },
  {
    name: 'Team',
    blurb: 'For teams building a shared brain.',
    monthly: 20,
    yearly: 16,
    features: [
      'Everything in Pro',
      'Shared workspaces',
      'Admin & permissions',
      'Collaborative editing',
      'SSO & audit logs',
    ],
    cta: 'Contact sales',
  },
]

export default function Pricing() {
  const [yearly, setYearly] = useState(false)

  return (
    <section id="pricing" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Simple, <span className="gradient-text">transparent</span> pricing
          </h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
            Start free. Upgrade when you're ready. Cancel anytime.
          </p>
        </Reveal>

        {/* Toggle */}
        <div className="mt-10 flex items-center justify-center gap-4">
          <span
            className={`text-sm font-medium transition-colors ${
              yearly ? 'text-slate-400 dark:text-slate-500' : 'text-slate-900 dark:text-white'
            }`}
          >
            Monthly
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={yearly}
            aria-label="Toggle yearly billing"
            onClick={() => setYearly((v) => !v)}
            className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors duration-300 ${
              yearly ? 'gradient-accent' : 'bg-slate-300 dark:bg-white/15'
            }`}
          >
            <span
              className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform duration-300 ${
                yearly ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
          <span
            className={`text-sm font-medium transition-colors ${
              yearly ? 'text-slate-900 dark:text-white' : 'text-slate-400 dark:text-slate-500'
            }`}
          >
            Yearly
          </span>
          <span className="rounded-full border border-green-500/30 bg-green-500/10 px-2.5 py-0.5 text-xs font-semibold text-green-600 dark:text-green-400">
            Save 25%
          </span>
        </div>

        {/* Tiers */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {tiers.map((tier, i) => {
            const price = yearly ? tier.yearly : tier.monthly
            return (
              <Reveal key={tier.name} delay={i * 100} className="h-full">
                <div
                  className={`relative flex h-full flex-col rounded-2xl p-7 transition-all duration-300 ${
                    tier.featured
                      ? 'border border-indigo-400 bg-gradient-to-b from-indigo-500/10 to-transparent shadow-xl shadow-indigo-500/10 dark:border-indigo-500/40 lg:-translate-y-3'
                      : 'border border-slate-200 bg-white shadow-sm hover:border-slate-300 dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none dark:hover:border-white/20'
                  }`}
                >
                {tier.featured && (
                  <span className="gradient-accent absolute -top-3 left-1/2 -translate-x-1/2 rounded-full px-3 py-1 text-xs font-semibold text-white shadow-lg shadow-indigo-500/30">
                    Most popular
                  </span>
                )}

                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                  {tier.name}
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{tier.blurb}</p>

                <div className="mt-6 flex items-end gap-1">
                  <span className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                    ${price}
                  </span>
                  <span className="mb-1 text-sm text-slate-500 dark:text-slate-400">
                    {price === 0 ? 'forever' : '/ mo'}
                  </span>
                </div>
                {price > 0 && (
                  <p className="mt-1 text-xs text-slate-500">
                    {yearly ? 'billed annually' : 'billed monthly'}
                  </p>
                )}

                <a
                  href="#"
                  className={`mt-6 rounded-full px-5 py-3 text-center text-sm font-semibold transition-all duration-300 ${
                    tier.featured
                      ? 'gradient-accent text-white shadow-lg shadow-indigo-500/25 hover:brightness-110'
                      : 'border border-slate-300 bg-white text-slate-900 hover:bg-slate-100 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:bg-white/10'
                  }`}
                >
                  {tier.cta}
                </a>

                  <ul className="mt-7 space-y-3">
                    {tier.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-300"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-500/15 text-indigo-600 dark:text-indigo-300">
                          <CheckIcon className="h-3.5 w-3.5" />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
