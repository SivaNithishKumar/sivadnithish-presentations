'use client'

import { motion } from 'framer-motion'
import { Rocket, MessageSquare, Brain } from 'lucide-react'
import GlassCard from '@/components/GlassCard'

const phases = [
  {
    icon: Rocket,
    phase: 'Phase 1',
    title: 'Affiliate Test',
    duration: 'Minimal effort',
    items: [
      "Join Raylo's Awin affiliate programme",
      '"Tech & Home Setup" optional checklist card',
      'Curate 3–4 mover-relevant products (laptop, console, phone)',
      'Track conversion data rigorously',
      '3-month evaluation period with clear success/failure criteria',
    ],
  },
  {
    icon: MessageSquare,
    phase: 'Phase 2',
    title: 'Conversational Integration',
    duration: 'If Phase 1 works',
    items: [
      "Bring Raylo recommendations into Jay's ChatGPT app flow",
      'Triggered when users complete core switches',
      "Log every referral in Jay's memory per user",
      'Build data for future features',
    ],
  },
  {
    icon: Brain,
    phase: 'Phase 3',
    title: 'Bill Intelligence',
    duration: 'Longer term',
    items: [
      'Open banking + Gmail agent integration',
      'Detect mobile contract spend automatically',
      'Proactively flag when SIM-only + Raylo lease is cheaper',
      'Highest-value play but requires most infrastructure',
    ],
  },
]

export default function SlidePhases() {
  return (
    <div className="flex h-full flex-col justify-center px-12 md:px-20">
      <motion.span
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-accent"
      >
        Implementation
      </motion.span>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 100 }}
        className="text-3xl font-extrabold md:text-5xl"
      >
        Three Phases, <span className="text-accent">Starting Simple</span>
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.35 }}
        className="mt-2 text-text-sub"
      >
        This section only matters if the team decides the idea is worth pursuing.
      </motion.p>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {phases.map((p, i) => {
          const Icon = p.icon
          return (
            <GlassCard key={p.phase} delay={0.3 + i * 0.15} glow={i === 0} className="p-5">
              <div className="flex items-center gap-3 mb-1">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/15">
                  <Icon className="h-5 w-5 text-accent" strokeWidth={2} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-accent px-2 py-0.5 text-[10px] font-bold text-black">
                      {p.phase}
                    </span>
                    <span className="text-sm font-extrabold text-text">{p.title}</span>
                  </div>
                  <p className="text-[10px] text-text-muted">{p.duration}</p>
                </div>
              </div>
              <div className="mt-3 space-y-2">
                {p.items.map((item, j) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + i * 0.15 + j * 0.06 }}
                    className="flex items-start gap-2 text-xs"
                  >
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/50" />
                    <span className="text-text-muted">{item}</span>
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
        transition={{ delay: 1.2 }}
        className="mt-4 text-center text-xs text-text-muted italic"
      >
        Important: Phase 1 is purely the Awin affiliate programme. Raylo Pay (embedded checkout) would only be relevant much later.
      </motion.p>
    </div>
  )
}
