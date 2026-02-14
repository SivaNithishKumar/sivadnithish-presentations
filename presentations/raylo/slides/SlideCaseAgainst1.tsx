'use client'

import { motion } from 'framer-motion'
import { AlertTriangle, Calculator, MessageSquareWarning, ArrowRight } from 'lucide-react'
import GlassCard from '@/components/GlassCard'

const comparisonRows = [
  { label: 'Monthly cost', lease: '£35.59/mo', buy: '£49.95/mo (0% finance)' },
  { label: 'Total over 24 months', lease: '£854', buy: '£1,199' },
  { label: 'You keep the phone?', lease: 'No — returned', buy: 'Yes — worth £400–550 resale' },
  { label: 'Net cost', lease: '£854', buy: '£650–800' },
  { label: 'Verdict', lease: '', buy: 'Buying wins by £54–204' },
]

export default function SlideCaseAgainst1() {
  return (
    <div className="flex h-full flex-col justify-center px-12 md:px-20">
      <motion.span
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-accent"
      >
        The Case Against
      </motion.span>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 100 }}
        className="text-3xl font-extrabold md:text-5xl"
      >
        The <span className="text-accent">Honest Risks</span>
      </motion.h2>

      {/* Important callout */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="mt-4 flex items-center gap-3 rounded-xl border border-accent/30 bg-warm-bg px-5 py-3"
      >
        <AlertTriangle className="h-5 w-5 shrink-0 text-accent" strokeWidth={2} />
        <p className="text-sm text-text-sub">
          <span className="font-bold text-text">This section matters most.</span>{' '}
          If the team has considered and rejected this before, these are likely the reasons why.
        </p>
      </motion.div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {/* Value comparison */}
        <GlassCard delay={0.4} glow className="p-5">
          <div className="flex items-center gap-3 mb-4">
            <Calculator className="h-5 w-5 text-accent" strokeWidth={2} />
            <span className="text-xs font-bold uppercase tracking-widest text-accent">Often Bad Value for Consumers</span>
          </div>
          <p className="mb-3 text-xs text-text-muted">iPhone 16 Pro &mdash; worked example:</p>
          <div className="space-y-2">
            {comparisonRows.map((row, i) => (
              <motion.div
                key={row.label}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.06 }}
                className="flex items-center gap-2 text-xs"
              >
                <span className="w-32 font-semibold text-text-muted">{row.label}</span>
                <span className="flex-1 text-red-400">{row.lease}</span>
                <span className="flex-1 text-green-400">{row.buy}</span>
              </motion.div>
            ))}
          </div>
        </GlassCard>

        {/* Backlash */}
        <GlassCard delay={0.6} className="p-5">
          <div className="flex items-center gap-3 mb-4">
            <MessageSquareWarning className="h-5 w-5 text-red-400" strokeWidth={2} />
            <span className="text-xs font-bold uppercase tracking-widest text-red-400">Consumer Backlash</span>
          </div>
          <p className="text-sm text-text-sub leading-relaxed">
            The PlayStation Flex launch generated significant negative sentiment across Reddit, gaming media,
            and consumer publications.
          </p>
          <div className="mt-4 rounded-lg border border-border bg-surface/50 px-3 py-2">
            <p className="text-xs text-text-muted italic">
              &ldquo;You&apos;ll own nothing and be happy&rdquo; &mdash; the criticism extends to
              tech leasing broadly, not just gaming.
            </p>
          </div>
          <div className="mt-4 space-y-2">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="flex items-start gap-2 text-xs"
            >
              <ArrowRight className="mt-0.5 h-3 w-3 shrink-0 text-red-400/60" strokeWidth={2} />
              <span className="text-text-muted">
                Associating JMI with a brand generating this backlash carries reputational risk,
                even if the backlash isn&apos;t about JMI directly
              </span>
            </motion.div>
          </div>
        </GlassCard>
      </div>
    </div>
  )
}
