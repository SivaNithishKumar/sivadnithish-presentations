'use client'

import { motion } from 'framer-motion'
import GlassCard from '@/components/GlassCard'

const questions = [
  {
    num: 1,
    q: 'Has anyone on the team explored Raylo or tech leasing partnerships before?',
    why: 'Avoids re-treading rejected ground',
  },
  {
    num: 2,
    q: "Is recommending a product that's often more expensive aligned with JMI's values?",
    why: "The central tension — if the answer is no, the rest doesn't matter",
  },
  {
    num: 3,
    q: 'Comparison framing vs pure affiliate — which approach?',
    why: 'Comparison protects trust but reduces conversion',
  },
  {
    num: 4,
    q: 'Is £12K–£24K/year in affiliate revenue meaningful enough?',
    why: 'Time on Raylo = time not on core product',
  },
  {
    num: 5,
    q: "Does tech setup fit within JMI's brand scope?",
    why: 'If no, then no tech partner fits — not just Raylo',
  },
  {
    num: 6,
    q: 'FCA compliance requirements for affiliates of regulated products?',
    why: 'Needs a definitive answer before any public-facing integration',
  },
  {
    num: 7,
    q: "Who owns this? Who tracks it? Who decides if it's working?",
    why: 'Without clear ownership, pilot projects drift',
  },
  {
    num: 8,
    q: 'Would a different tech partner (Amazon, Back Market, Currys) be a better fit?',
    why: 'Two separate questions: category fit vs partner fit',
  },
]

export default function SlideQuestions() {
  return (
    <div className="flex h-full flex-col justify-center px-12 md:px-20">
      <motion.span
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-accent"
      >
        Discussion
      </motion.span>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 100 }}
        className="text-3xl font-extrabold md:text-5xl"
      >
        8 Questions That <span className="text-accent">Decide This</span>
      </motion.h2>

      <GlassCard delay={0.3} className="mt-8 p-5">
        <div className="grid gap-3 md:grid-cols-2">
          {questions.map((q, i) => (
            <motion.div
              key={q.num}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.06 }}
              className="flex items-start gap-3 rounded-lg border border-border bg-surface/50 px-4 py-3"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-bold text-black">
                {q.num}
              </span>
              <div>
                <p className="text-sm font-semibold text-text">{q.q}</p>
                <p className="mt-1 text-[10px] text-text-muted">{q.why}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </GlassCard>
    </div>
  )
}
