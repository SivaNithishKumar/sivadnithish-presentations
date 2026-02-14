'use client'

import { motion } from 'framer-motion'
import GlassCard from '@/components/GlassCard'

const dataPoints = [
  { value: '£49.4B', label: 'UK CE Market', sub: '2024, Grand View Research' },
  { value: '1.2M+', label: 'UK Home Movers / Year', sub: 'HMRC / reallymoving' },
  { value: '£1,793', label: 'London Mover Tech Spend', sub: 'Top-Removals / TwentyCi' },
  { value: '£50+', label: 'CPA Per Affiliate Sale', sub: 'Awin programme listing' },
  { value: '53%', label: 'Emissions Reduction / Device', sub: 'Raylo sustainability report' },
  { value: '120%', label: 'Net Revenue Retention', sub: 'Raylo Year-End Review' },
]

const financials = [
  { label: 'Revenue (FY Sep 2024)', value: '£27.9M (+42% YoY)' },
  { label: 'EBITDA (FY2024)', value: '£5.6M (positive)' },
  { label: 'Subscribers', value: '100,000+' },
  { label: 'NPS', value: '60' },
  { label: 'Total funding', value: '$340M+' },
  { label: 'Debt facility', value: '£125M (NatWest, S&P-rated)' },
]

export default function SlideData() {
  return (
    <div className="flex h-full flex-col justify-center px-12 md:px-20">
      <motion.span
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-accent"
      >
        Data
      </motion.span>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 100 }}
        className="text-3xl font-extrabold md:text-5xl"
      >
        Numbers That <span className="text-accent">Matter</span>
      </motion.h2>

      {/* Big stat grid */}
      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">
        {dataPoints.map((d, i) => (
          <GlassCard key={d.label} delay={0.3 + i * 0.08} glow={i === 2} className="p-4 text-center">
            <p className="text-2xl font-extrabold text-accent md:text-3xl">{d.value}</p>
            <p className="mt-1 text-sm font-semibold text-text">{d.label}</p>
            <p className="text-[10px] text-text-muted">{d.sub}</p>
          </GlassCard>
        ))}
      </div>

      {/* Raylo financials summary */}
      <GlassCard delay={0.9} className="mt-5 p-4">
        <p className="mb-3 text-xs font-bold uppercase tracking-widest text-text-muted">
          Raylo Financial Summary
        </p>
        <div className="grid grid-cols-2 gap-x-8 gap-y-2 md:grid-cols-3">
          {financials.map((f, i) => (
            <motion.div
              key={f.label}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 + i * 0.06 }}
              className="flex items-center justify-between text-xs"
            >
              <span className="text-text-muted">{f.label}</span>
              <span className="font-semibold text-text">{f.value}</span>
            </motion.div>
          ))}
        </div>
      </GlassCard>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="mt-3 text-center text-[10px] text-text-muted"
      >
        Data quality note: Raylo&apos;s own figures come from company disclosures and third-party databases, not audited public filings.
        All figures should be treated as directional, not definitive.
      </motion.p>
    </div>
  )
}
