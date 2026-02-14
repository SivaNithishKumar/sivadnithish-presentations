'use client'

import { motion } from 'framer-motion'
import { Database, MousePointerClick, BarChart3, ArrowRight } from 'lucide-react'
import GlassCard from '@/components/GlassCard'

const pillars = [
  {
    icon: Database,
    pillar: 'KNOW',
    desc: 'Bring live data ChatGPT doesn\'t have',
    jay: ['Live broadband deals from our database', 'Real-time energy tariffs', 'Council tax rates, area data'],
  },
  {
    icon: MousePointerClick,
    pillar: 'DO',
    desc: 'Take real actions on behalf of users',
    jay: ['Book Move Specialist appointments', 'Set up utilities & broadband', 'Trigger provider signups'],
  },
  {
    icon: BarChart3,
    pillar: 'SHOW',
    desc: 'Present information visually',
    jay: ['Broadband comparison tables', 'Personalised moving checklists', 'Savings dashboards'],
  },
]

export default function SlideAlignment() {
  return (
    <div className="flex h-full flex-col justify-center px-12 md:px-20">
      <motion.span
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-accent"
      >
        Platform Fit
      </motion.span>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 100 }}
        className="text-3xl font-extrabold md:text-5xl"
      >
        OpenAI&apos;s Framework = <span className="text-accent">What We Do</span>
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.35 }}
        className="mt-2 max-w-2xl text-text-sub"
      >
        OpenAI says great apps are &ldquo;surprisingly small — 3-5 focused tools&rdquo;
        that clearly advance <span className="font-semibold text-text">Know</span>,{' '}
        <span className="font-semibold text-text">Do</span>, or{' '}
        <span className="font-semibold text-text">Show</span>. That&apos;s literally Jay.
      </motion.p>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {pillars.map((p, i) => {
          const Icon = p.icon
          return (
            <GlassCard key={p.pillar} delay={0.3 + i * 0.12} glow={i === 1} className="p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/15">
                  <Icon className="h-5 w-5 text-accent" strokeWidth={2} />
                </div>
                <span className="text-lg font-extrabold text-accent">{p.pillar}</span>
              </div>
              <p className="text-xs text-text-muted mb-3">{p.desc}</p>
              <div className="space-y-2">
                {p.jay.map((item, j) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.12 + j * 0.06 }}
                    className="flex items-center gap-2 text-xs"
                  >
                    <ArrowRight className="h-3 w-3 shrink-0 text-accent/60" strokeWidth={2} />
                    <span className="text-text">{item}</span>
                  </motion.div>
                ))}
              </div>
            </GlassCard>
          )
        })}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-5 text-center text-xs text-text-muted italic"
      >
        &ldquo;If you struggle to summarize what the app does in one sentence, the model will too.&rdquo; &mdash; OpenAI
      </motion.p>
    </div>
  )
}
