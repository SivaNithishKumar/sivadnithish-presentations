'use client'

import { motion } from 'framer-motion'
import { Users, Coins, Wrench, ArrowRight } from 'lucide-react'
import GlassCard from '@/components/GlassCard'

const reasons = [
  {
    icon: Users,
    title: 'High-Intent Audience',
    points: [
      'Mover spending 3x more predictable than non-movers (TwentyCi)',
      'Londoners average £1,793 on home-improving tech',
      'UK homeowners spend £13,000 within first year of moving',
      'This is data-backed, not speculative',
    ],
  },
  {
    icon: Coins,
    title: 'Material Commission',
    points: [
      'Minimum £50 CPA on all sales via Awin',
      'Volume bonuses and CPA boosts for top performers',
      'Commission on full device RRP, not monthly lease amount',
      '30-day cookie window, high conversion rates',
    ],
  },
  {
    icon: Wrench,
    title: 'Low Integration Effort',
    points: [
      'JMI already has affiliate infrastructure live',
      'Just a new checklist card and tracked links',
      'No API integration needed for Phase 1',
      'No new system architecture or engineering dependency',
    ],
  },
]

export default function SlideCaseFor1() {
  return (
    <div className="flex h-full flex-col justify-center px-12 md:px-20">
      <motion.span
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-accent"
      >
        The Case For
      </motion.span>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 100 }}
        className="text-3xl font-extrabold md:text-5xl"
      >
        Why This <span className="text-accent">Could Work</span>
      </motion.h2>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {reasons.map((r, i) => {
          const Icon = r.icon
          return (
            <GlassCard key={r.title} delay={0.3 + i * 0.12} glow={i === 0} className="p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/15">
                  <Icon className="h-5 w-5 text-accent" strokeWidth={2} />
                </div>
                <span className="text-sm font-extrabold text-text">{r.title}</span>
              </div>
              <div className="space-y-2">
                {r.points.map((point, j) => (
                  <motion.div
                    key={point}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.12 + j * 0.06 }}
                    className="flex items-start gap-2 text-xs"
                  >
                    <ArrowRight className="mt-0.5 h-3 w-3 shrink-0 text-accent/60" strokeWidth={2} />
                    <span className="text-text-muted">{point}</span>
                  </motion.div>
                ))}
              </div>
            </GlassCard>
          )
        })}
      </div>
    </div>
  )
}
