'use client'

import { motion } from 'framer-motion'
import { Star, Target, PoundSterling, ArrowRight } from 'lucide-react'
import GlassCard from '@/components/GlassCard'

const reviewData = [
  { platform: 'Trustpilot', score: '4.5/5', reviews: '~21K reviews', color: 'text-green-400' },
  { platform: 'Sitejabber', score: '1.3/5', reviews: '16 reviews', color: 'text-red-400' },
  { platform: 'PissedConsumer', score: '1.9/5', reviews: '232 reviews', color: 'text-red-400' },
]

const complaints = [
  'Direct debit collection errors and £19–29 late payment fees',
  'Difficulty contacting support (no phone line, chat/WhatsApp only)',
  'Charges for "damage" on returned devices that customers dispute',
  'Confusing end-of-lease ownership terms',
]

export default function SlideCaseAgainst2() {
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
        Brand &amp; <span className="text-accent">Revenue Concerns</span>
      </motion.h2>

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {/* Mixed Reviews */}
        <GlassCard delay={0.3} className="p-5">
          <div className="flex items-center gap-3 mb-4">
            <Star className="h-5 w-5 text-accent" strokeWidth={2} />
            <span className="text-xs font-bold uppercase tracking-widest text-accent">Mixed Reviews</span>
          </div>
          <div className="space-y-3 mb-4">
            {reviewData.map((r, i) => (
              <motion.div
                key={r.platform}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.08 }}
                className="flex items-center justify-between"
              >
                <span className="text-sm text-text">{r.platform}</span>
                <div className="text-right">
                  <span className={`text-sm font-bold ${r.color}`}>{r.score}</span>
                  <p className="text-[10px] text-text-muted">{r.reviews}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <p className="text-xs text-text-muted">Common complaints:</p>
          <div className="mt-2 space-y-1.5">
            {complaints.map((c, i) => (
              <motion.div
                key={c}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 + i * 0.06 }}
                className="flex items-start gap-2 text-[11px]"
              >
                <ArrowRight className="mt-0.5 h-2.5 w-2.5 shrink-0 text-red-400/60" strokeWidth={2} />
                <span className="text-text-muted">{c}</span>
              </motion.div>
            ))}
          </div>
        </GlassCard>

        {/* Not Core */}
        <GlassCard delay={0.5} className="p-5">
          <div className="flex items-center gap-3 mb-4">
            <Target className="h-5 w-5 text-text-muted" strokeWidth={2} />
            <span className="text-xs font-bold uppercase tracking-widest text-text-muted">Not Core to JMI</span>
          </div>
          <p className="text-sm text-text-sub leading-relaxed">
            JMI helps people switch <span className="font-bold text-text">essential services</span>:
            energy, broadband, water, council tax, mobile, insurance.
          </p>
          <p className="mt-3 text-sm text-text-sub leading-relaxed">
            Tech leasing is a <span className="font-bold text-text">&ldquo;nice to have&rdquo;</span>{' '}
            not a <span className="font-bold text-text">&ldquo;need to have&rdquo;</span> for someone moving home.
          </p>
          <div className="mt-4 rounded-lg border border-border bg-surface/50 px-3 py-2">
            <p className="text-xs text-text-muted italic">
              There&apos;s a difference between &ldquo;Jay helps you set up your new home&rdquo; and
              &ldquo;Jay helps you set up your new home and also lease a PS5.&rdquo;
            </p>
          </div>
        </GlassCard>

        {/* Revenue */}
        <GlassCard delay={0.7} className="p-5">
          <div className="flex items-center gap-3 mb-4">
            <PoundSterling className="h-5 w-5 text-text-muted" strokeWidth={2} />
            <span className="text-xs font-bold uppercase tracking-widest text-text-muted">Revenue Reality</span>
          </div>
          <p className="text-sm text-text-sub leading-relaxed mb-3">
            Even with £50 CPA, the maths need scrutiny:
          </p>
          <div className="space-y-2 text-xs">
            <div className="flex items-center justify-between rounded-lg border border-border bg-surface/50 px-3 py-2">
              <span className="text-text-muted">1,000 users/mo see Raylo</span>
              <span className="font-bold text-text">× 2% conversion</span>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-border bg-surface/50 px-3 py-2">
              <span className="text-text-muted">= 20 conversions</span>
              <span className="font-bold text-text">× £50 CPA</span>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-accent/30 bg-warm-bg px-3 py-2">
              <span className="text-text-muted">Annual revenue</span>
              <span className="font-extrabold text-accent">~£12,000/yr</span>
            </div>
          </div>
          <p className="mt-3 text-xs text-text-muted">
            Is this meaningful enough relative to the brand risk and team&apos;s attention?
          </p>
        </GlassCard>
      </div>
    </div>
  )
}
