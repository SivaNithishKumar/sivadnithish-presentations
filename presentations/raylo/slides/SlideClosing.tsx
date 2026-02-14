'use client'

import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import GlassCard from '@/components/GlassCard'

const links = [
  { label: 'Raylo', url: 'raylo.com' },
  { label: 'PlayStation Flex', url: 'playstation-flex.raylopay.com' },
  { label: 'Raylo Awin Programme', url: 'ui.awin.com/merchant-profile/22137' },
  { label: 'Raylo Trustpilot', url: 'uk.trustpilot.com/review/raylo.com' },
  { label: 'Independent Review (critical)', url: 'householdmoneysaving.com/raylo-review' },
]

export default function SlideClosing() {
  return (
    <div className="flex h-full flex-col items-center justify-center text-center px-8">
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.8 }}
        className="mb-6 h-[2px] w-16 origin-center bg-accent"
      />

      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 80 }}
        className="text-3xl font-extrabold leading-snug md:text-5xl"
      >
        This Is a <span className="text-accent">Starting Point</span>.
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.6, type: 'spring', stiffness: 120 }}
        className="mt-6 max-w-lg text-lg text-text-sub"
      >
        Not a recommendation &mdash; a starting point for discussion.
        The team&apos;s answers to those 8 questions will determine whether this idea lives or dies.
      </motion.p>

      {/* Links */}
      <GlassCard delay={0.9} className="mt-10 p-5">
        <p className="mb-3 text-xs font-bold uppercase tracking-widest text-text-muted">
          Key Links for Further Reading
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          {links.map((l, i) => (
            <motion.div
              key={l.label}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 + i * 0.08 }}
              className="flex items-center gap-1.5 text-xs"
            >
              <ExternalLink className="h-3 w-3 text-accent" strokeWidth={2} />
              <span className="font-semibold text-text">{l.label}</span>
              <span className="text-text-muted">{l.url}</span>
            </motion.div>
          ))}
        </div>
      </GlassCard>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="mt-8 text-xs text-text-muted"
      >
        Research compiled February 2026 &nbsp;|&nbsp; JMI Internal &nbsp;|&nbsp; Sources include Raylo, Awin, Tracxn, Trustpilot, TwentyCi, and tech press
      </motion.p>
    </div>
  )
}
