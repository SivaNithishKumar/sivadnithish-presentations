'use client'

import { motion } from 'framer-motion'
import { Zap, ArrowRight, Crown, Wifi, ListChecks, MapPin, CalendarCheck, Shield, Home } from 'lucide-react'
import GlassCard from '@/components/GlassCard'

const tier1 = [
  { icon: Wifi, label: 'Broadband comparison' },
  { icon: Zap, label: 'Energy tariff comparison' },
  { icon: ListChecks, label: 'Moving checklist' },
  { icon: MapPin, label: 'Area intelligence' },
]

const tier2 = [
  { icon: CalendarCheck, label: 'Move Specialist booking' },
  { icon: Shield, label: 'Insurance comparison' },
  { icon: Home, label: 'Full move management' },
]

export default function SlideStrategy() {
  return (
    <div className="flex h-full flex-col justify-center px-14 md:px-20">
      <motion.span
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-accent"
      >
        Go-to-Market
      </motion.span>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 100 }}
        className="text-4xl font-extrabold md:text-5xl"
      >
        Two-Tier <span className="text-accent">Strategy</span>
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.35 }}
        className="mt-3 max-w-3xl text-lg text-text-sub"
      >
        Every major launch partner uses the same playbook — deliver value in ChatGPT,
        hand off for deeper engagement. Zillow, Spotify, Uber Eats all do this.
      </motion.p>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {/* Tier 1 */}
        <GlassCard delay={0.3} glow className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <Zap className="h-6 w-6 text-accent" strokeWidth={2} />
            <div>
              <p className="text-lg font-extrabold text-accent">Tier 1 — In ChatGPT</p>
              <p className="text-sm text-text-sub">Instant value, zero friction</p>
            </div>
          </div>
          <div className="space-y-3">
            {tier1.map((item, i) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + i * 0.08 }}
                  className="flex items-center gap-3"
                >
                  <Icon className="h-5 w-5 shrink-0 text-accent/70" strokeWidth={2} />
                  <span className="text-base text-text">{item.label}</span>
                </motion.div>
              )
            })}
          </div>
          <div className="mt-4 rounded-lg border border-accent/20 bg-warm-bg px-4 py-2">
            <p className="text-sm text-text-sub">
              Earns commissions directly via affiliate links — user never leaves the chat
            </p>
          </div>
        </GlassCard>

        {/* Tier 2 */}
        <GlassCard delay={0.5} className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <Crown className="h-6 w-6 text-text-sub" strokeWidth={2} />
            <div>
              <p className="text-lg font-extrabold text-text">Tier 2 — Handoff to JMI</p>
              <p className="text-sm text-text-sub">High-value, full relationship</p>
            </div>
          </div>
          <div className="space-y-3">
            {tier2.map((item, i) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + i * 0.08 }}
                  className="flex items-center gap-3"
                >
                  <Icon className="h-5 w-5 shrink-0 text-text-muted" strokeWidth={2} />
                  <span className="text-base text-text">{item.label}</span>
                </motion.div>
              )
            })}
          </div>
          <div className="mt-4 rounded-lg border border-border bg-surface/50 px-4 py-2">
            <p className="text-sm text-text-sub">
              Captures the high-LTV customer — JMI owns the full relationship
            </p>
          </div>
        </GlassCard>
      </div>

      {/* Bridge callout */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="mt-6 flex items-center gap-4 rounded-xl border border-accent/30 bg-warm-bg px-6 py-4"
      >
        <ArrowRight className="h-5 w-5 shrink-0 text-accent" strokeWidth={2} />
        <p className="text-base text-text-sub">
          <span className="font-bold text-text">ChatGPT is the world&apos;s biggest intent-capture machine.</span>{' '}
          JMI&apos;s platform is where the full relationship lives. Jay bridges both.
        </p>
      </motion.div>
    </div>
  )
}
