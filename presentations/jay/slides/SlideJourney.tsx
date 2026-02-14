'use client'

import { motion } from 'framer-motion'
import { User, Bot, ArrowRight, Wifi, CalendarCheck, CheckCircle } from 'lucide-react'
import GlassCard from '@/components/GlassCard'

const steps = [
  {
    icon: User,
    speaker: 'User',
    message: '"I\'m moving to Birmingham next month — help me get set up"',
    accent: false,
  },
  {
    icon: Bot,
    speaker: 'ChatGPT suggests Jay',
    message: 'Recognises moving intent, surfaces Jay as the right app',
    accent: true,
  },
  {
    icon: Wifi,
    speaker: 'Jay',
    message: 'Searches live broadband deals — 8 results under £35 at 100Mbps+',
    accent: true,
  },
  {
    icon: CalendarCheck,
    speaker: 'Jay',
    message: 'Books a Move Specialist call for Thursday at 2pm',
    accent: true,
  },
  {
    icon: CheckCircle,
    speaker: 'Result',
    message: 'Checklist created, broadband sorted, appointment booked — in under 2 minutes',
    accent: true,
  },
]

export default function SlideJourney() {
  return (
    <div className="flex h-full flex-col justify-center px-12 md:px-20">
      <motion.span
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-accent"
      >
        The Experience
      </motion.span>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 100 }}
        className="text-3xl font-extrabold md:text-5xl"
      >
        One Conversation. <span className="text-accent">Fully Sorted.</span>
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.35 }}
        className="mt-2 text-text-sub"
      >
        The entire funnel — discovery, comparison, booking — happens inside ChatGPT.
      </motion.p>

      {/* Journey flow */}
      <div className="mt-8 space-y-3">
        {steps.map((step, i) => {
          const Icon = step.icon
          return (
            <div key={i} className="flex items-start gap-3">
              {/* Connector */}
              {i > 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 + i * 0.15 }}
                  className="absolute -mt-3 ml-[13px]"
                >
                  <ArrowRight className="h-3 w-3 rotate-90 text-accent/40" />
                </motion.div>
              )}
              <GlassCard
                delay={0.3 + i * 0.15}
                glow={i === steps.length - 1}
                className="flex w-full items-center gap-4 p-4"
              >
                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                  step.accent ? 'bg-accent/15 text-accent' : 'bg-surface text-text-sub'
                }`}>
                  <Icon className="h-5 w-5" strokeWidth={2} />
                </div>
                <div className="flex-1">
                  <p className="text-xs font-bold uppercase tracking-wider text-text-muted">
                    {step.speaker}
                  </p>
                  <p className="mt-0.5 text-sm text-text">{step.message}</p>
                </div>
              </GlassCard>
            </div>
          )
        })}
      </div>
    </div>
  )
}
