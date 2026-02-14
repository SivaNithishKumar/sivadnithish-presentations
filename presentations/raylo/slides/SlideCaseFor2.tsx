'use client'

import { motion } from 'framer-motion'
import { TrendingUp, Clock, Compass, Leaf } from 'lucide-react'
import GlassCard from '@/components/GlassCard'

const reasons = [
  {
    icon: TrendingUp,
    title: 'Financially Stable',
    points: [
      'EBITDA positive FY2024 at £5.6M (up from £1.9M loss)',
      '£125M NatWest debt facility, S&P green financing',
      'New debt round closed January 2026',
      'Macquarie Group holds 24% stake — institutional oversight',
    ],
  },
  {
    icon: Clock,
    title: 'Perfect Timing',
    points: [
      'PlayStation Flex launched Feb 12, 2026 — massive attention',
      'Raylo actively hiring Partnerships Manager for Raylo Pay',
      'In active growth mode seeking distribution partners',
      'Window open to approach as strategic partner, not generic affiliate',
    ],
  },
  {
    icon: Compass,
    title: 'First-Mover Opportunity',
    points: [
      'No UK moving platform offers tech leasing',
      'Mony Group, competitors — none doing this',
      'If tech setup is a genuine mover need, this is genuine white space',
    ],
  },
]

export default function SlideCaseFor2() {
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
        Timing &amp; <span className="text-accent">Positioning</span>
      </motion.h2>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {reasons.map((r, i) => {
          const Icon = r.icon
          return (
            <GlassCard key={r.title} delay={0.3 + i * 0.12} glow={i === 1} className="p-5">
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
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/50" />
                    <span className="text-text-muted">{point}</span>
                  </motion.div>
                ))}
              </div>
            </GlassCard>
          )
        })}
      </div>

      {/* B Corp alignment callout */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="mt-6 flex items-center gap-4 rounded-xl border border-accent/30 bg-warm-bg px-6 py-4"
      >
        <Leaf className="h-5 w-5 shrink-0 text-accent" strokeWidth={2} />
        <p className="text-sm text-text-sub">
          <span className="font-bold text-text">B Corp &amp; sustainability alignment:</span>{' '}
          Raylo&apos;s circular model extends device lifespans from 2.6 to 7 years, reducing per-handset emissions by 53%.
          S&P-verified green financing &mdash; first in the sector.
        </p>
      </motion.div>
    </div>
  )
}
