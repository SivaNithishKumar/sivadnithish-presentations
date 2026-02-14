'use client'

import { motion } from 'framer-motion'
import { Building2, Shield, Leaf, TrendingUp } from 'lucide-react'
import GlassCard from '@/components/GlassCard'

const stats = [
  { value: '£27.9M', label: 'Revenue (FY2024)', sub: '+42% YoY' },
  { value: '100K+', label: 'Subscribers', sub: '+59% growth' },
  { value: '£5.6M', label: 'EBITDA', sub: 'First time positive' },
  { value: '$340M+', label: 'Total Funding', sub: 'Equity + Debt' },
]

const details = [
  { icon: Building2, text: 'Founded 2019, London' },
  { icon: Shield, text: 'FCA-authorised and regulated' },
  { icon: Leaf, text: 'B Corp certified' },
  { icon: TrendingUp, text: 'Backed by NatWest, Macquarie (24%), Telefónica' },
]

export default function SlideProfile() {
  return (
    <div className="flex h-full flex-col justify-center px-12 md:px-20">
      <motion.span
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-accent"
      >
        Company Profile
      </motion.span>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 100 }}
        className="text-3xl font-extrabold md:text-5xl"
      >
        Raylo at a <span className="text-accent">Glance</span>
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.35 }}
        className="mt-3 max-w-3xl text-lg text-text-sub"
      >
        London-based fintech that leases consumer electronics on monthly subscriptions.
        Recently launched <span className="font-bold text-text">PlayStation Flex</span> with Sony.
      </motion.p>

      {/* Stats grid */}
      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map((s, i) => (
          <GlassCard key={s.label} delay={0.3 + i * 0.1} glow={i === 0} className="p-5 text-center">
            <p className="text-3xl font-extrabold text-accent md:text-4xl">{s.value}</p>
            <p className="mt-1 text-sm font-semibold text-text">{s.label}</p>
            <p className="text-xs text-text-muted">{s.sub}</p>
          </GlassCard>
        ))}
      </div>

      {/* Details row */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="mt-6 flex flex-wrap items-center justify-center gap-6"
      >
        {details.map((d, i) => {
          const Icon = d.icon
          return (
            <motion.div
              key={d.text}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 + i * 0.08 }}
              className="flex items-center gap-2 text-sm text-text-muted"
            >
              <Icon className="h-4 w-4 text-accent" strokeWidth={2} />
              <span>{d.text}</span>
            </motion.div>
          )
        })}
      </motion.div>
    </div>
  )
}
