'use client'

import { motion } from 'framer-motion'
import GlassCard from '@/components/GlassCard'

const rows = [
  { component: 'Backend API', current: 'FastAPI on Railway', need: 'HTTPS endpoint', status: 'done' },
  { component: 'Tools', current: '10+ agents, 20+ tools', need: '3-5 MCP tools', status: 'done' },
  { component: 'Broadband Data', current: 'DuckDB + live deals', need: 'Structured response', status: 'done' },
  { component: 'Appointments', current: 'Full CRUD API', need: 'Tool wrapper', status: 'done' },
  { component: 'UI Components', current: 'React components', need: 'HTML/JS iframes', status: 'port' },
  { component: 'Auth', current: 'Supabase JWT', need: 'OAuth 2.1 + PKCE', status: 'new' },
]

const phases = [
  { phase: 'Phase 1', title: 'Core MCP Server', duration: '1-2 weeks', items: ['3 core tools', 'OAuth layer', 'Dev mode testing'] },
  { phase: 'Phase 2', title: 'UI + Polish', duration: '1-2 weeks', items: ['Iframe widgets', '2 more tools', 'Edge cases'] },
  { phase: 'Phase 3', title: 'Submit & Launch', duration: '1 week', items: ['Submission materials', 'OpenAI review', 'Go live'] },
]

export default function SlideFeasibility() {
  return (
    <div className="flex h-full flex-col justify-center px-12 md:px-20">
      <motion.span
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-accent"
      >
        Technical Feasibility
      </motion.span>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 100 }}
        className="text-3xl font-extrabold md:text-4xl"
      >
        <span className="text-accent">70%</span> Already Built
      </motion.h2>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {/* Readiness table */}
        <GlassCard delay={0.3} className="p-4">
          <p className="mb-3 text-xs font-bold uppercase tracking-widest text-text-muted">Readiness Check</p>
          <div className="space-y-2">
            {rows.map((r, i) => (
              <motion.div
                key={r.component}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.06 }}
                className="flex items-center gap-2 text-xs"
              >
                <span className={`h-2 w-2 shrink-0 rounded-full ${
                  r.status === 'done' ? 'bg-green-500' : r.status === 'port' ? 'bg-yellow-500' : 'bg-accent'
                }`} />
                <span className="w-24 font-semibold text-text">{r.component}</span>
                <span className="flex-1 text-text-muted">{r.current} &rarr; {r.need}</span>
              </motion.div>
            ))}
          </div>
        </GlassCard>

        {/* Timeline */}
        <GlassCard delay={0.5} glow className="p-4">
          <p className="mb-3 text-xs font-bold uppercase tracking-widest text-accent">4-5 Week Timeline</p>
          <div className="space-y-4">
            {phases.map((p, i) => (
              <motion.div
                key={p.phase}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + i * 0.1 }}
              >
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-accent px-2 py-0.5 text-[10px] font-bold text-black">{p.phase}</span>
                  <span className="text-sm font-bold text-text">{p.title}</span>
                  <span className="ml-auto text-xs text-text-muted">{p.duration}</span>
                </div>
                <ul className="mt-1 ml-8 space-y-0.5">
                  {p.items.map(item => (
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
