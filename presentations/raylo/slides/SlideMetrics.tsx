'use client'

import { motion } from 'framer-motion'
import { MousePointerClick, BarChart3, ShieldCheck, MessageCircleWarning, AlertTriangle } from 'lucide-react'
import GlassCard from '@/components/GlassCard'

const metrics = [
  {
    icon: MousePointerClick,
    label: 'Click-through rate',
    target: '>5%',
    desc: 'of users who reach the Raylo checklist step',
  },
  {
    icon: BarChart3,
    label: 'Conversion rate',
    target: '>1.5%',
    desc: 'of clicks converting to Raylo sales',
  },
  {
    icon: ShieldCheck,
    label: 'Customer complaints',
    target: 'Zero',
    desc: 'complaints attributable to the Raylo recommendation',
  },
  {
    icon: MessageCircleWarning,
    label: 'Social mentions',
    target: 'Zero',
    desc: 'negative social media mentions linking JMI to Raylo',
  },
]

export default function SlideMetrics() {
  return (
    <div className="flex h-full flex-col justify-center px-12 md:px-20">
      <motion.span
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-accent"
      >
        Phase 1 Metrics
      </motion.span>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 100 }}
        className="text-3xl font-extrabold md:text-5xl"
      >
        How We&apos;d Know It&apos;s <span className="text-accent">Working</span>
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.35 }}
        className="mt-3 text-text-sub"
      >
        Suggested success criteria for the 3-month evaluation period.
      </motion.p>

      {/* Metric cards */}
      <div className="mt-8 grid grid-cols-2 gap-5 md:grid-cols-4">
        {metrics.map((m, i) => {
          const Icon = m.icon
          return (
            <GlassCard key={m.label} delay={0.3 + i * 0.1} glow={i === 0 || i === 1} className="p-5 text-center">
              <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-accent/15">
                <Icon className="h-5 w-5 text-accent" strokeWidth={2} />
              </div>
              <p className="text-3xl font-extrabold text-accent">{m.target}</p>
              <p className="mt-1 text-sm font-semibold text-text">{m.label}</p>
              <p className="mt-1 text-[10px] text-text-muted">{m.desc}</p>
            </GlassCard>
          )
        })}
      </div>

      {/* Fail condition */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
        className="mt-6 flex items-center gap-4 rounded-xl border border-accent/30 bg-warm-bg px-6 py-4"
      >
        <AlertTriangle className="h-5 w-5 shrink-0 text-accent" strokeWidth={2} />
        <p className="text-sm text-text-sub">
          <span className="font-bold text-text">If any of these fail &rarr; pause and reassess.</span>{' '}
          Key decision: Does Jay present leasing as one option alongside buying? Or just link to Raylo?
          The first is consumer-first; the second is affiliate-first.
        </p>
      </motion.div>
    </div>
  )
}
