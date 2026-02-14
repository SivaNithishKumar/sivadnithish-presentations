'use client'

import { motion } from 'framer-motion'
import { FileText, AlertTriangle } from 'lucide-react'
import GlassCard from '@/components/GlassCard'

export default function SlideContext() {
  return (
    <div className="flex h-full flex-col justify-center px-12 md:px-20">
      <motion.span
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-accent"
      >
        What This Is
      </motion.span>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 100 }}
        className="text-3xl font-extrabold md:text-5xl"
      >
        Research, <span className="text-accent">Not a Recommendation</span>
      </motion.h2>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <GlassCard delay={0.3} className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <FileText className="h-6 w-6 text-accent" strokeWidth={2} />
            <span className="text-sm font-bold uppercase tracking-widest text-accent">Purpose</span>
          </div>
          <p className="text-sm text-text-sub leading-relaxed">
            This is research to help the team evaluate whether a Raylo partnership is worth
            exploring. It is <span className="font-bold text-text">not a recommendation</span>,
            a business case, or an implementation plan.
          </p>
          <p className="mt-4 text-sm text-text-sub leading-relaxed">
            It presents the <span className="font-bold text-text">honest case for and against</span>,
            so the team can make an informed decision quickly.
          </p>
        </GlassCard>

        <GlassCard delay={0.5} glow className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <AlertTriangle className="h-6 w-6 text-accent" strokeWidth={2} />
            <span className="text-sm font-bold uppercase tracking-widest text-accent">Important Note</span>
          </div>
          <p className="text-sm text-text-sub leading-relaxed">
            The team may have already considered and rejected this idea. This document exists so
            the team doesn&apos;t need to start from scratch if the question comes up again.
          </p>
          <div className="mt-4 rounded-lg border border-accent/20 bg-warm-bg px-4 py-3">
            <p className="text-xs text-text-muted italic">
              &ldquo;The case against is deliberately more detailed than the case for &mdash;
              because the risks need more unpacking than the benefits.&rdquo;
            </p>
          </div>
        </GlassCard>
      </div>
    </div>
  )
}
