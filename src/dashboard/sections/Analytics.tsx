import { motion } from 'framer-motion'
import {
  apiUsage,
  embeddingGrowth,
  documentsUploaded,
  agentPerformance,
} from '../data'
import GlassCard from '../components/GlassCard'
import SectionHeader from '../components/SectionHeader'
import AreaChart from '../components/charts/AreaChart'
import LineChart from '../components/charts/LineChart'
import BarChart from '../components/charts/BarChart'
import PerformanceBars from '../components/charts/PerformanceBars'
import TrendBadge from '../components/TrendBadge'
import { stagger, viewport } from '../components/motion'

interface PanelProps {
  title: string
  value: string
  trend?: number
  children: React.ReactNode
}

function Panel({ title, value, trend, children }: PanelProps) {
  return (
    <GlassCard item className="p-5">
      <div className="mb-3 flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-400">{title}</p>
          <p className="mt-0.5 text-2xl font-bold tracking-tight text-white">
            {value}
          </p>
        </div>
        {trend !== undefined && <TrendBadge value={trend} />}
      </div>
      {children}
    </GlassCard>
  )
}

export default function Analytics() {
  return (
    <section>
      <SectionHeader
        eyebrow="Analytics"
        title="Performance overview"
        action={
          <div className="hidden items-center gap-1 rounded-lg border border-white/[0.08] bg-white/[0.03] p-1 text-xs font-medium sm:flex">
            {['7D', '30D', '90D'].map((t, i) => (
              <button
                key={t}
                className={`rounded-md px-2.5 py-1 transition-colors ${
                  i === 1
                    ? 'bg-white/[0.08] text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        }
      />

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        className="grid grid-cols-1 gap-4 lg:grid-cols-2"
      >
        <Panel title="API Usage" value="1.28M requests" trend={23.7}>
          <AreaChart data={apiUsage} id="api" unit="k" />
        </Panel>

        <Panel title="Embedding Growth" value="6.3M vectors" trend={31.2}>
          <LineChart data={embeddingGrowth} id="emb" unit="M" />
        </Panel>

        <Panel title="Documents Uploaded" value="7,280 this quarter" trend={8.2}>
          <BarChart data={documentsUploaded} id="docs" />
        </Panel>

        <Panel title="Agent Performance" value="96.4% avg accuracy" trend={1.3}>
          <div className="py-3">
            <PerformanceBars data={agentPerformance} />
          </div>
        </Panel>
      </motion.div>
    </section>
  )
}
