'use client'

import { motion } from 'framer-motion'
import { Home, Wifi, Zap, TrendingUp, Users, PoundSterling } from 'lucide-react'
import GlassCard from '@/components/GlassCard'

const stats = [
  { icon: Home, value: '1.15M', label: 'Property transactions', sub: '2025 forecast, +12% YoY' },
  { icon: Users, value: '2.4-3M', label: 'Household moves/year', sub: '~100K moves every month' },
  { icon: Wifi, value: '1.62M', label: 'Broadband switches', sub: 'First year of One Touch Switch' },
  { icon: Zap, value: '3M', label: 'Energy switches in 2024', sub: '+38% YoY, 800K first-time switchers' },
  { icon: PoundSterling, value: '£1.5B', label: 'Comparison site revenue', sub: 'Top 5 UK sites combined' },
  { icon: TrendingUp, value: '57%', label: 'UK consumers open to AI', sub: 'Likely to engage with AI chatbot on a brand site' },
]

export default function SlideMarket() {
  return (
    <div className="flex h-full flex-col justify-center px-12 md:px-20">
      <motion.span
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-accent"
      >
        Addressable Market
      </motion.span>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 100 }}
        className="text-3xl font-extrabold md:text-5xl"
      >
        The Numbers Behind the <span className="text-accent">Opportunity</span>
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.35 }}
        className="mt-2 text-text-sub"
      >
        Every number below is a person who needs exactly what Jay already does.
      </motion.p>

      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">
        {stats.map((s, i) => {
          const Icon = s.icon
          return (
            <GlassCard key={s.label} delay={0.3 + i * 0.08} glow={i === 4}>
              <Icon className="h-5 w-5 text-accent" strokeWidth={2} />
              <p className="mt-2 text-2xl font-extrabold text-accent md:text-3xl">{s.value}</p>
              <p className="mt-1 text-sm font-semibold text-text">{s.label}</p>
              <p className="text-xs text-text-muted">{s.sub}</p>
            </GlassCard>
          )
        })}
      </div>
    </div>
  )
}
