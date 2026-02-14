'use client'

import { motion } from 'framer-motion'
import { ShoppingCart, Recycle, Store, Ban } from 'lucide-react'
import GlassCard from '@/components/GlassCard'

const alternatives = [
  {
    icon: ShoppingCart,
    name: 'Amazon Affiliates',
    pros: ['Zero brand risk', 'Universal consumer trust', 'Huge product range'],
    cons: ['1–3% commission on electronics', 'Much lower revenue per sale'],
    verdict: 'Brand-safe but low revenue',
  },
  {
    icon: Recycle,
    name: 'Back Market',
    pros: ['Sells refurbished outright — consumer owns it', 'Aligned with "save money" message', 'Sustainable angle'],
    cons: ['Smaller UK presence', 'No leasing component'],
    verdict: 'Best value alignment',
  },
  {
    icon: Store,
    name: 'Currys / John Lewis',
    pros: ['High consumer trust', 'Multiple product categories', 'Established UK retailers'],
    cons: ['Lower commission rates', 'Less differentiated offer'],
    verdict: 'Safest option',
  },
  {
    icon: Ban,
    name: 'No Tech Partner',
    pros: ['Stay focused on utility services', 'Zero brand risk', 'No distraction from core'],
    cons: ['Miss potential revenue stream', 'Competitors could move first'],
    verdict: 'Legitimate strategic choice',
  },
]

export default function SlideAlternatives() {
  return (
    <div className="flex h-full flex-col justify-center px-12 md:px-20">
      <motion.span
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-accent"
      >
        Options
      </motion.span>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 100 }}
        className="text-3xl font-extrabold md:text-5xl"
      >
        If Not Raylo, <span className="text-accent">What Else?</span>
      </motion.h2>

      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        {alternatives.map((a, i) => {
          const Icon = a.icon
          return (
            <GlassCard key={a.name} delay={0.3 + i * 0.1} glow={i === 1} className="p-4">
              <div className="flex items-center gap-2 mb-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/15">
                  <Icon className="h-4 w-4 text-accent" strokeWidth={2} />
                </div>
                <span className="text-sm font-extrabold text-text">{a.name}</span>
              </div>

              <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-green-400">Pros</p>
              <div className="space-y-1 mb-3">
                {a.pros.map((p) => (
                  <p key={p} className="text-[11px] text-text-muted">&bull; {p}</p>
                ))}
              </div>

              <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-red-400">Cons</p>
              <div className="space-y-1 mb-3">
                {a.cons.map((c) => (
                  <p key={c} className="text-[11px] text-text-muted">&bull; {c}</p>
                ))}
              </div>

              <div className="rounded-lg border border-accent/20 bg-warm-bg px-2 py-1.5">
                <p className="text-[10px] font-semibold text-accent">{a.verdict}</p>
              </div>
            </GlassCard>
          )
        })}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-4 text-center text-xs text-text-muted italic"
      >
        Separates two questions: &ldquo;Is tech a good category for JMI?&rdquo; vs &ldquo;Is Raylo the right partner?&rdquo;
      </motion.p>
    </div>
  )
}
