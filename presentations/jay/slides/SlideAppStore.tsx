'use client'

import { motion } from 'framer-motion'
import { MessageSquare, Plug, LayoutGrid, Users, Download, CreditCard } from 'lucide-react'
import GlassCard from '@/components/GlassCard'

const howItWorks = [
  {
    icon: MessageSquare,
    step: '1',
    title: 'User asks ChatGPT',
    desc: '"I\'m moving to Manchester, help me find broadband deals"',
  },
  {
    icon: Plug,
    step: '2',
    title: 'ChatGPT suggests an app',
    desc: 'It recognises the intent and surfaces the most relevant app automatically',
  },
  {
    icon: LayoutGrid,
    step: '3',
    title: 'App runs inside the chat',
    desc: 'Interactive UI, real data, real actions — all without leaving the conversation',
  },
]

const notGptStore = [
  { old: 'Custom instructions on ChatGPT', now: 'Full software running inside ChatGPT' },
  { old: 'Text-only responses', now: 'Interactive UIs — tables, forms, maps, cards' },
  { old: 'No real-world actions', now: 'Book appointments, complete purchases, fetch live data' },
  { old: 'User has to find and pick a GPT', now: 'ChatGPT auto-suggests the right app contextually' },
]

export default function SlideAppStore() {
  return (
    <div className="flex h-full flex-col justify-center px-14 md:px-20">
      <motion.span
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-accent"
      >
        The Platform
      </motion.span>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 100 }}
        className="text-4xl font-extrabold md:text-6xl"
      >
        What Is the ChatGPT <span className="text-accent">App Store</span>?
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.35 }}
        className="mt-3 max-w-3xl text-lg text-text-sub"
      >
        Launched Dec 2025. Not the old GPT Store — this is a real app platform.
        Companies like Zillow, Spotify, and Expedia already run full products inside ChatGPT conversations.
      </motion.p>

      {/* How it works - 3 steps */}
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {howItWorks.map((s, i) => {
          const Icon = s.icon
          return (
            <GlassCard key={s.title} delay={0.3 + i * 0.1} glow={i === 2} className="p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-base font-bold text-black">
                  {s.step}
                </div>
                <Icon className="h-6 w-6 text-accent" strokeWidth={2} />
              </div>
              <p className="text-lg font-bold text-text">{s.title}</p>
              <p className="mt-1 text-sm text-text-muted">{s.desc}</p>
            </GlassCard>
          )
        })}
      </div>

      {/* Not the GPT Store */}
      <GlassCard delay={0.7} className="mt-6 p-5">
        <p className="mb-3 text-sm font-bold uppercase tracking-widest text-text-muted">
          Old GPT Store vs New App Store
        </p>
        <div className="grid grid-cols-2 gap-x-10 gap-y-2.5">
          {notGptStore.map((row, i) => (
            <motion.div
              key={row.now}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 + i * 0.06 }}
              className="flex items-start gap-3 text-sm"
            >
              <span className="mt-0.5 text-accent font-bold">vs</span>
              <div>
                <span className="text-text-muted line-through">{row.old}</span>
                <span className="text-text-muted"> &rarr; </span>
                <span className="font-semibold text-text">{row.now}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </GlassCard>

      {/* Bottom stats */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1 }}
        className="mt-5 flex items-center justify-center gap-10"
      >
        <div className="flex items-center gap-2 text-sm text-text-muted">
          <Download className="h-5 w-5 text-accent" strokeWidth={2} />
          <span>No downloads needed</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-text-muted">
          <Users className="h-5 w-5 text-accent" strokeWidth={2} />
          <span>No signups — OAuth handles it</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-text-muted">
          <CreditCard className="h-5 w-5 text-accent" strokeWidth={2} />
          <span>Ads now being tested for app discovery</span>
        </div>
      </motion.div>
    </div>
  )
}
