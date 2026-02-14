'use client'

import { motion } from 'framer-motion'
import GlassCard from '@/components/GlassCard'

const tools = [
  { num: '1', name: 'search_broadband_deals', desc: 'Live UK broadband comparison with real pricing', pillar: 'KNOW' },
  { num: '2', name: 'compare_energy_tariffs', desc: 'Energy supplier comparison and switching', pillar: 'KNOW' },
  { num: '3', name: 'get_moving_checklist', desc: 'Personalised moving task management', pillar: 'SHOW' },
  { num: '4', name: 'book_move_specialist', desc: 'Direct appointment scheduling', pillar: 'DO' },
  { num: '5', name: 'get_area_info', desc: 'Neighbourhood intelligence and insights', pillar: 'KNOW' },
]

export default function SlideProposal() {
  return (
    <div className="flex h-full flex-col justify-center px-12 md:px-20">
      <motion.span
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-accent"
      >
        The Proposal
      </motion.span>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 100 }}
        className="text-3xl font-extrabold md:text-5xl"
      >
        5 Tools. Instant Value.
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.35 }}
        className="mt-2 text-text-sub"
      >
        Following OpenAI&apos;s &ldquo;3-5 focused tools&rdquo; guideline — each maps to Know / Do / Show.
      </motion.p>

      {/* Tools list */}
      <div className="mt-8 space-y-3">
        {tools.map((t, i) => (
          <GlassCard key={t.name} delay={0.3 + i * 0.1} className="flex items-center gap-5 p-4">
            {/* Number circle */}
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-bold text-black">
              {t.num}
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold text-text">
                <code className="rounded bg-surface px-1.5 py-0.5 text-accent text-xs font-mono">
                  {t.name}
                </code>
              </p>
              <p className="mt-0.5 text-xs text-text-muted">{t.desc}</p>
            </div>
            {/* Pillar badge */}
            <span className="rounded-full border border-accent/40 bg-warm-bg px-3 py-0.5 text-[10px] font-bold text-accent">
              {t.pillar}
            </span>
          </GlassCard>
        ))}
      </div>
    </div>
  )
}
