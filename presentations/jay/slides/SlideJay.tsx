'use client'

import { motion } from 'framer-motion'
import { Wifi, Zap, CalendarCheck, ListChecks, MapPin, MessageSquare } from 'lucide-react'
import GlassCard from '@/components/GlassCard'

const capabilities = [
  { icon: Wifi, title: 'Broadband Comparison', desc: 'Real-time deals from live database' },
  { icon: Zap, title: 'Energy Tariffs', desc: 'Compare and switch suppliers' },
  { icon: CalendarCheck, title: 'Appointment Booking', desc: 'Move Specialist scheduling' },
  { icon: ListChecks, title: 'Moving Checklists', desc: 'Personalised task management' },
  { icon: MapPin, title: 'Area Intelligence', desc: 'Schools, amenities, weather' },
  { icon: MessageSquare, title: 'Multi-Channel', desc: 'Web, WhatsApp, Phone — live now' },
]

const proofPoints = [
  { stat: '400K+', label: 'Moves processed' },
  { stat: '4.9/5', label: 'Trustpilot rating' },
  { stat: '£6M', label: 'Series A (2025)' },
  { stat: 'B Corp', label: 'Score: 96.0' },
]

export default function SlideJay() {
  return (
    <div className="flex h-full flex-col justify-center px-12 md:px-20">
      <motion.span
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-accent"
      >
        What We&apos;ve Built
      </motion.span>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 100 }}
        className="text-3xl font-extrabold md:text-5xl"
      >
        Jay Already <span className="text-accent">Exists</span>
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.35 }}
        className="mt-2 text-text-sub"
      >
        A production AI moving assistant — not a prototype. Built on FastAPI + Claude Sonnet 4.5 + Next.js.
      </motion.p>

      {/* Capabilities grid */}
      <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3">
        {capabilities.map((c, i) => {
          const Icon = c.icon
          return (
            <GlassCard key={c.title} delay={0.3 + i * 0.08} className="p-4">
              <Icon className="h-5 w-5 text-accent" strokeWidth={2} />
              <p className="mt-2 text-sm font-bold text-text">{c.title}</p>
              <p className="text-xs text-text-muted">{c.desc}</p>
            </GlassCard>
          )
        })}
      </div>

      {/* Proof points */}
      <div className="mt-6 flex items-center gap-6">
        {proofPoints.map((p, i) => (
          <motion.div
            key={p.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 + i * 0.1 }}
            className="text-center"
          >
            <p className="text-2xl font-extrabold text-accent">{p.stat}</p>
            <p className="text-xs text-text-muted">{p.label}</p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
