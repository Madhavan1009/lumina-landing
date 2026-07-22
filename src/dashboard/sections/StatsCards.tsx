import { motion } from 'framer-motion'
import { stats } from '../data'
import GlassCard from '../components/GlassCard'
import AnimatedNumber from '../components/AnimatedNumber'
import TrendBadge from '../components/TrendBadge'
import Sparkline from '../components/charts/Sparkline'
import { stagger, viewport } from '../components/motion'

const sparkColors = ['#a78bfa', '#60a5fa', '#22d3ee', '#e879f9', '#34d399']

export default function StatsCards() {
  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
    >
      {stats.map((s, i) => {
        const Icon = s.icon
        return (
          <GlassCard key={s.label} interactive item className="p-5">
            <div className="flex items-start justify-between">
              <div
                className={`grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br ${s.accent} shadow-lg`}
              >
                <Icon className="h-5 w-5 text-white" />
              </div>
              <TrendBadge value={s.trend} />
            </div>

            <p className="mt-4 text-sm font-medium text-slate-400">{s.label}</p>
            <div className="mt-1 text-2xl font-bold tracking-tight text-white">
              <AnimatedNumber
                value={s.value}
                format={s.display}
                suffix={s.suffix}
              />
            </div>

            <Sparkline
              data={s.spark}
              id={String(i)}
              stroke={sparkColors[i]}
              className="mt-3 h-9 w-full"
            />
          </GlassCard>
        )
      })}
    </motion.div>
  )
}
