'use client'

import { motion } from 'framer-motion'
import { Rocket, Layers, Crown } from 'lucide-react'
import GlassCard from '@/components/GlassCard'

const phases = [
  {
    icon: Rocket,
    phase: 'Launch',
    duration: '4-5 weeks',
    items: [
      'Wrap 3 core tools as MCP endpoints (broadband, booking, checklist)',
      'Add OAuth 2.1 layer',
      'Build iframe widgets for in-chat UI',
      'Submit to OpenAI for review',
    ],
  },
  {
    icon: Layers,
    phase: 'Expand',
    duration: 'Post-launch',
    items: [
      'Add energy tariff and area info tools',
      'Integrate Agentic Commerce for in-chat transactions',
      'Memory integration — persistent user preferences across sessions',
      'Refine tool descriptions for optimal ChatGPT routing',
    ],
  },
  {
    icon: Crown,
    phase: 'Own the Category',
    duration: '2027+',
    items: [
      'Jay becomes the default assistant ChatGPT suggests for any UK move',
      'Expand into insurance, removals, council tax',
      'Cross-sell into other ChatGPT surfaces (mobile, desktop, API)',
    ],
  },
]

export default function SlideRoadmap() {
  return (
    <div className="flex h-full flex-col justify-center px-12 md:px-20">
      <motion.span
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-accent"
      >
        Execution Plan
      </motion.span>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 100 }}
        className="text-3xl font-extrabold md:text-5xl"
      >
        From Here to <span className="text-accent">Category Leader</span>
      </motion.h2>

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
                  <p className="text-sm font-extrabold text-text">{p.phase}</p>
                  <p className="text-[10px] font-bold text-accent">{p.duration}</p>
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
    </div>
  )
}
