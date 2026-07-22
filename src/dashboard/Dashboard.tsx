import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Sidebar from './Sidebar'
import Topbar from './Topbar'
import Hero from './sections/Hero'
import StatsCards from './sections/StatsCards'
import KnowledgeBase from './sections/KnowledgeBase'
import Agents from './sections/Agents'
import Analytics from './sections/Analytics'
import ActivityTimeline from './sections/ActivityTimeline'
import QuickActions from './sections/QuickActions'
import DashFooter from './sections/DashFooter'
import DashboardSkeleton from './components/DashboardSkeleton'

export default function Dashboard() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [loading, setLoading] = useState(true)

  // Force this route to dark, regardless of the landing page's theme.
  useEffect(() => {
    const root = document.documentElement
    const had = root.classList.contains('dark')
    root.classList.add('dark')
    const t = setTimeout(() => setLoading(false), 900)
    return () => {
      clearTimeout(t)
      if (!had) root.classList.remove('dark')
    }
  }, [])

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-slate-200">
      {/* Ambient floating gradient blobs behind everything */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-32 top-0 h-[32rem] w-[32rem] rounded-full bg-emerald-600/10 blur-[120px] animate-blob-drift" />
        <div className="absolute right-0 top-1/3 h-[28rem] w-[28rem] rounded-full bg-blue-600/10 blur-[120px] animate-blob-drift [animation-delay:-9s]" />
        <div className="absolute bottom-0 left-1/3 h-[26rem] w-[26rem] rounded-full bg-cyan-500/[0.07] blur-[120px] animate-blob-drift [animation-delay:-4s]" />
      </div>

      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />

      <div className="relative lg:pl-64">
        <Topbar onMenu={() => setMenuOpen(true)} />

        <main className="mx-auto max-w-[1400px] px-4 py-6 lg:px-8 lg:py-8">
          {loading ? (
            <DashboardSkeleton />
          ) : (
            <motion.div
              key="content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="space-y-12"
            >
              <Hero />
              <StatsCards />
              <KnowledgeBase />
              <Agents />
              <Analytics />

              <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                <div className="lg:col-span-2">
                  <ActivityTimeline />
                </div>
                <div>
                  <QuickActions />
                </div>
              </section>

              <DashFooter />
            </motion.div>
          )}
        </main>
      </div>
    </div>
  )
}
