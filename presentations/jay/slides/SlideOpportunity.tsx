'use client'

import { motion } from 'framer-motion'
import GlassCard from '@/components/GlassCard'

const stats = [
  { value: '800M', label: 'Weekly active ChatGPT users', sub: 'Confirmed Oct 2025' },
  { value: '2.5B', label: 'Prompts processed per day', sub: 'Massive engagement' },
  { value: '10M+', label: 'Paid subscribers', sub: 'High-value audience' },
  { value: 'Dec 18', label: 'App Directory launched', sub: '2025 — New platform' },
]

export default function SlideOpportunity() {
  return (
    <div className="flex h-full flex-col justify-center px-12 md:px-20">
      {/* Section label */}
      <motion.span
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-accent"
      >
        The Platform
      </motion.span>

      {/* Title */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 100 }}
        className="text-3xl font-extrabold md:text-5xl"
      >
        The ChatGPT App Store Is Live
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="mt-3 max-w-2xl text-text-sub"
      >
        Not the old GPT Store — a full third-party integration platform with interactive UIs,
        real transactions, and live external data inside ChatGPT conversations.
      </motion.p>

      {/* Stats grid */}
      <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map((s, i) => (
          <GlassCard key={s.label} delay={0.4 + i * 0.1} glow={i === 0}>
            <p className="text-3xl font-extrabold text-accent md:text-4xl">{s.value}</p>
            <p className="mt-2 text-sm font-semibold text-text">{s.label}</p>
            <p className="mt-1 text-xs text-text-muted">{s.sub}</p>
          </GlassCard>
        ))}
      </div>
    </div>
  )
}
