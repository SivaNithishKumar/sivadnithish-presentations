'use client'

import { motion } from 'framer-motion'
import { ThumbsUp, ThumbsDown, ArrowRight } from 'lucide-react'
import GlassCard from '@/components/GlassCard'

const forPoints = [
  'Movers spend heavily on tech (£1,793 avg in London)',
  '£50+ CPA per sale via Awin affiliate programme',
  'JMI already runs affiliate partnerships',
  'Low-effort, low-risk, adds a new category',
]

const againstPoints = [
  'Tech leasing controversial ("you\'ll own nothing" backlash)',
  'Buying outright often £200–400 cheaper than leasing',
  'Brand risk associating JMI with a financially questionable product',
  'Not core to JMI\'s moving-essentials value proposition',
]

export default function SlideArgument() {
  return (
    <div className="flex h-full flex-col justify-center px-12 md:px-20">
      <motion.span
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-accent"
      >
        Executive Summary
      </motion.span>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 100 }}
        className="text-3xl font-extrabold md:text-5xl"
      >
        The Argument in <span className="text-accent">30 Seconds</span>
      </motion.h2>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {/* FOR */}
        <GlassCard delay={0.3} className="p-6 border-green-500/30">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-green-500/15">
              <ThumbsUp className="h-5 w-5 text-green-400" strokeWidth={2} />
            </div>
            <span className="text-lg font-extrabold text-green-400">FOR</span>
          </div>
          <div className="space-y-3">
            {forPoints.map((point, i) => (
              <motion.div
                key={point}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.08 }}
                className="flex items-start gap-2 text-sm"
              >
                <ArrowRight className="mt-0.5 h-3 w-3 shrink-0 text-green-400/60" strokeWidth={2} />
                <span className="text-text-sub">{point}</span>
              </motion.div>
            ))}
          </div>
        </GlassCard>

        {/* AGAINST */}
        <GlassCard delay={0.5} className="p-6 border-red-500/30">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-red-500/15">
              <ThumbsDown className="h-5 w-5 text-red-400" strokeWidth={2} />
            </div>
            <span className="text-lg font-extrabold text-red-400">AGAINST</span>
          </div>
          <div className="space-y-3">
            {againstPoints.map((point, i) => (
              <motion.div
                key={point}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + i * 0.08 }}
                className="flex items-start gap-2 text-sm"
              >
                <ArrowRight className="mt-0.5 h-3 w-3 shrink-0 text-red-400/60" strokeWidth={2} />
                <span className="text-text-sub">{point}</span>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="mt-6 rounded-xl border border-accent/30 bg-warm-bg px-5 py-3 text-center"
      >
        <p className="text-sm text-text-sub">
          <span className="font-bold text-text">The central question:</span>{' '}
          If Jay is a trusted financial companion, can we recommend a product that is often financially worse for the user?
        </p>
      </motion.div>
    </div>
  )
}
