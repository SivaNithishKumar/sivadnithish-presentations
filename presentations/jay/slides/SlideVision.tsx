'use client'

import { motion } from 'framer-motion'
import GlassCard from '@/components/GlassCard'

const advantages = [
  { title: 'First Mover', desc: 'No moving assistant exists anywhere in the ChatGPT ecosystem' },
  { title: 'Zero Distribution Cost', desc: 'ChatGPT auto-suggests apps based on conversation context' },
  { title: 'Real Proprietary Data', desc: 'Live broadband deals & energy tariffs ChatGPT can\'t access alone' },
  { title: 'Revenue Day One', desc: 'Commission model works today via link-outs — no future dependency' },
]

const timeline = [
  { year: '2026', items: ['Launch as first UK moving app', 'Drive appointments & commissions', 'Build brand with 800M users'] },
  { year: '2027', items: ['Agentic Commerce for in-chat transactions', 'Expand tools: insurance, removals', 'International expansion'] },
  { year: 'Vision', items: ['Jay = default moving assistant', 'AI-first platform, widest distribution', 'Strategic acquisition target'] },
]

export default function SlideVision() {
  return (
    <div className="flex h-full flex-col justify-center px-12 md:px-20">
      <motion.span
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-accent"
      >
        Strategic Advantage
      </motion.span>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 100 }}
        className="text-3xl font-extrabold md:text-4xl"
      >
        Why Jay <span className="text-accent">Wins</span>
      </motion.h2>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {/* Advantages */}
        <div className="space-y-3">
          {advantages.map((a, i) => (
            <GlassCard key={a.title} delay={0.3 + i * 0.1} className="p-4">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 text-accent text-lg">&#x2713;</span>
                <div>
                  <p className="text-sm font-bold text-text">{a.title}</p>
                  <p className="text-xs text-text-muted">{a.desc}</p>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>

        {/* Roadmap */}
        <GlassCard delay={0.5} glow className="p-5">
          <p className="mb-4 text-xs font-bold uppercase tracking-widest text-accent">Roadmap</p>
          <div className="relative space-y-5 pl-4">
            {/* Timeline line */}
            <div className="absolute left-[7px] top-1 bottom-1 w-[2px] bg-accent/30" />
            {timeline.map((t, i) => (
              <motion.div
                key={t.year}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + i * 0.15 }}
                className="relative"
              >
                <div className="absolute -left-4 top-1 h-3 w-3 rounded-full border-2 border-accent bg-black" />
                <p className="text-sm font-extrabold text-accent">{t.year}</p>
                <ul className="mt-1 space-y-0.5">
                  {t.items.map(item => (
                    <li key={item} className="text-xs text-text-muted">&bull; {item}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  )
}
