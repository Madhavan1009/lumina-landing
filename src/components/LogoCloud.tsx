import Reveal from './Reveal'

const companies = ['Northwind', 'Acme Corp', 'Quantech', 'Vertex', 'Lumen Labs', 'Everly']

export default function LogoCloud() {
  return (
    <section className="border-y border-slate-200 bg-slate-100/60 py-12 dark:border-white/5 dark:bg-white/[0.02]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <p className="text-center text-sm font-medium uppercase tracking-wider text-slate-500">
            Trusted by fast-moving teams at
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-6 sm:gap-x-16">
            {companies.map((name) => (
              <span
                key={name}
                className="text-lg font-bold tracking-tight text-slate-400 transition-all duration-300 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300 sm:text-xl"
              >
                {name}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
