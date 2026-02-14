'use client'

import { motion } from 'framer-motion'
import { TrendingDown, Clock, ShieldOff } from 'lucide-react'
import GlassCard from '@/components/GlassCard'

const incumbents = [
  { name: 'MoneySuperMarket', status: 'No ChatGPT app' },
  { name: 'Uswitch', status: 'No ChatGPT app' },
  { name: 'CompareTheMarket', status: 'No ChatGPT app' },
  { name: 'Rightmove', status: 'No ChatGPT app' },
  { name: 'Zoopla', status: 'No ChatGPT app' },
]

export default function SlideTuio() {
  return (
    <div className="flex h-full flex-col justify-center px-12 md:px-20">
      <motion.span
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-accent"
      >
        Market Signal
      </motion.span>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 100 }}
        className="text-3xl font-extrabold md:text-5xl"
      >
        Investors Are Already <span className="text-accent">Pricing In Disruption</span>
      </motion.h2>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {/* Impact card */}
        <GlassCard delay={0.3} glow className="flex flex-col justify-center p-6">
          <div className="flex items-center gap-3 mb-4">
            <TrendingDown className="h-6 w-6 text-accent" strokeWidth={2} />
            <span className="text-xs font-bold uppercase tracking-widest text-accent">Feb 9-10, 2026</span>
          </div>
          <p className="text-sm text-text-sub">
            <span className="font-bold text-text">Insurify</span> (US auto insurance) and{' '}
            <span className="font-bold text-text">Tuio</span> (Spanish home insurance)
            launched ChatGPT apps within 24 hours.
          </p>
          <p className="mt-4 text-4xl font-extrabold text-accent md:text-5xl">&pound;144M</p>
          <p className="mt-1 text-sm text-text-sub">
            wiped off Mony Group the next day. Shares crashed{' '}
            <span className="font-bold text-text">13% to a 13-year low</span>.
          </p>
          <p className="mt-2 text-xs text-text-muted">
            GoCompare owner Future also dropped 6.6%
          </p>
          <div className="mt-4 rounded-lg border border-border bg-surface/50 px-3 py-2">
            <p className="text-xs text-text-muted italic">
              Even if analysts called it a knee-jerk reaction — the market is telling us
              comparison and aggregation businesses are now in the crosshairs.
            </p>
          </div>
        </GlassCard>

        {/* Incumbents still absent */}
        <GlassCard delay={0.5} className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <ShieldOff className="h-5 w-5 text-text-muted" strokeWidth={2} />
            <span className="text-xs font-bold uppercase tracking-widest text-text-muted">UK Incumbents — Still Absent</span>
          </div>
          <div className="space-y-2.5">
            {incumbents.map((inc, i) => (
              <motion.div
                key={inc.name}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + i * 0.08 }}
                className="flex items-center justify-between rounded-lg border border-border bg-surface/50 px-4 py-2"
              >
                <span className="text-sm font-semibold text-text">{inc.name}</span>
                <span className="text-xs text-text-muted">{inc.status}</span>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1 }}
        className="mt-5 flex items-center gap-3 rounded-xl border border-accent/30 bg-warm-bg px-5 py-3"
      >
        <Clock className="h-4 w-4 shrink-0 text-accent" strokeWidth={2} />
        <span className="text-sm text-text-sub">
          First movers shape the narrative.{' '}
          <span className="font-bold text-text">They have the resources to catch up fast once they wake up.</span>
        </span>
      </motion.div>
    </div>
  )
}
