'use client'

import { motion } from 'framer-motion'
import { Link2, CreditCard, Target, ArrowRight } from 'lucide-react'
import GlassCard from '@/components/GlassCard'

const now = [
  { title: 'Broadband commissions', desc: 'User picks a deal in ChatGPT, completes signup on our platform' },
  { title: 'Energy switching commissions', desc: 'Same flow — compare in-chat, convert via link-out' },
  { title: 'Move Specialist bookings', desc: 'Direct lead gen — appointments booked inside the conversation' },
]

const future = [
  { title: 'In-chat transactions via ACP', desc: 'Agentic Commerce Protocol (OpenAI + Stripe) enables purchases without leaving ChatGPT' },
  { title: 'Insurance comparison', desc: 'Expand tools into home, contents, and life insurance' },
  { title: 'Removals & services', desc: 'Booking removals, cleaning, mail redirect — all commission-based' },
]

export default function SlideRevenue() {
  return (
    <div className="flex h-full flex-col justify-center px-12 md:px-20">
      <motion.span
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-accent"
      >
        Revenue Model
      </motion.span>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 100 }}
        className="text-3xl font-extrabold md:text-5xl"
      >
        Same Model, <span className="text-accent">New Channel</span>
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.35 }}
        className="mt-2 text-text-sub"
      >
        Our existing commission structure works within ChatGPT&apos;s current rules. No dependency on future features.
      </motion.p>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {/* Today */}
        <GlassCard delay={0.3} glow className="p-5">
          <div className="flex items-center gap-3 mb-4">
            <Link2 className="h-5 w-5 text-accent" strokeWidth={2} />
            <span className="text-xs font-bold uppercase tracking-widest text-accent">Revenue Today (Link-outs)</span>
          </div>
          <div className="space-y-3">
            {now.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.08 }}
              >
                <div className="flex items-center gap-2">
                  <ArrowRight className="h-3 w-3 shrink-0 text-accent" strokeWidth={2} />
                  <p className="text-sm font-bold text-text">{item.title}</p>
                </div>
                <p className="ml-5 text-xs text-text-muted">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </GlassCard>

        {/* Tomorrow */}
        <GlassCard delay={0.5} className="p-5">
          <div className="flex items-center gap-3 mb-4">
            <CreditCard className="h-5 w-5 text-text-muted" strokeWidth={2} />
            <span className="text-xs font-bold uppercase tracking-widest text-text-muted">Revenue Tomorrow (ACP)</span>
          </div>
          <div className="space-y-3">
            {future.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + i * 0.08 }}
              >
                <div className="flex items-center gap-2">
                  <ArrowRight className="h-3 w-3 shrink-0 text-text-muted" strokeWidth={2} />
                  <p className="text-sm font-bold text-text">{item.title}</p>
                </div>
                <p className="ml-5 text-xs text-text-muted">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-5 flex items-center justify-center gap-6"
      >
        <div className="text-center">
          <p className="text-xl font-extrabold text-accent">~4%</p>
          <p className="text-[10px] text-text-muted">OpenAI&apos;s cut on ACP transactions</p>
        </div>
        <div className="h-8 w-px bg-border" />
        <div className="text-center">
          <Target className="mx-auto h-5 w-5 text-accent mb-1" strokeWidth={2} />
          <p className="text-[10px] text-text-muted">Zero customer acquisition cost</p>
        </div>
        <div className="h-8 w-px bg-border" />
        <div className="text-center">
          <p className="text-xl font-extrabold text-accent">800M</p>
          <p className="text-[10px] text-text-muted">users — ChatGPT auto-suggests relevant apps</p>
        </div>
      </motion.div>
    </div>
  )
}
