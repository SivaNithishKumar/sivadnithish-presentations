'use client'

import { motion } from 'framer-motion'
import GlassCard from '@/components/GlassCard'

const exists = [
  { name: 'Zillow', region: 'US', date: 'Oct 2025' },
  { name: 'Redfin', region: 'US/Canada', date: 'Feb 2026' },
  { name: 'Zumper', region: 'US', date: 'Feb 2026' },
  { name: 'Tuio', region: 'Spain', date: 'Feb 2026' },
]

const missing = [
  'No moving assistance app',
  'No broadband comparison',
  'No energy switching',
  'No UK home services app',
  'No Rightmove or Zoopla',
  'No MoneySuperMarket',
]

export default function SlideGap() {
  return (
    <div className="flex h-full flex-col justify-center px-12 md:px-20">
      <motion.span
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-accent"
      >
        Competitive Analysis
      </motion.span>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 100 }}
        className="text-3xl font-extrabold md:text-5xl"
      >
        The Category Is <span className="text-accent">Empty</span>
      </motion.h2>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {/* What exists */}
        <GlassCard delay={0.3} className="space-y-3">
          <p className="text-xs font-bold uppercase tracking-widest text-text-muted">
            What Exists (All US-focused)
          </p>
          {exists.map((app, i) => (
            <motion.div
              key={app.name}
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + i * 0.08 }}
              className="flex items-center justify-between rounded-lg border border-border bg-surface/50 px-4 py-2"
            >
              <span className="font-semibold text-text">{app.name}</span>
              <span className="text-xs text-text-muted">{app.region} &middot; {app.date}</span>
            </motion.div>
          ))}
        </GlassCard>

        {/* What's missing */}
        <GlassCard delay={0.4} glow className="space-y-3">
          <p className="text-xs font-bold uppercase tracking-widest text-accent">
            What Does NOT Exist
          </p>
          {missing.map((item, i) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + i * 0.08 }}
              className="flex items-center gap-3 text-sm"
            >
              <span className="text-accent font-bold text-lg">&#x2717;</span>
              <span className="text-text">{item}</span>
            </motion.div>
          ))}
        </GlassCard>
      </div>

      {/* Tuio callout */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="mt-6 rounded-xl border border-accent/30 bg-warm-bg px-6 py-3 text-center"
      >
        <span className="text-text-sub text-sm">
          Tuio launched a home insurance ChatGPT app &rarr;{' '}
          <span className="font-bold text-accent">&pound;144M wiped off MoneySuperMarket&apos;s parent in one day</span>
        </span>
      </motion.div>
    </div>
  )
}
