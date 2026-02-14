'use client'

import { motion } from 'framer-motion'
import { Smartphone, Laptop, Tablet, Gamepad2, Watch } from 'lucide-react'
import GlassCard from '@/components/GlassCard'

const products = [
  { icon: Smartphone, name: 'Smartphones', examples: 'iPhone 16/17, Galaxy S25', from: '£14.99/mo' },
  { icon: Laptop, name: 'Laptops', examples: 'MacBook Pro, MacBook Air', from: '£17.92/mo' },
  { icon: Tablet, name: 'Tablets', examples: 'iPad Pro, iPad Air', from: '£10.72/mo' },
  { icon: Gamepad2, name: 'Gaming', examples: 'PS5, PS5 Pro, PS Portal', from: '£9.95/mo' },
  { icon: Watch, name: 'Accessories', examples: 'DualSense Edge, Wearables', from: '£5.99/mo' },
]

const features = [
  'No upfront cost',
  'Soft credit check',
  'Free next-day delivery',
  'Lifetime warranty',
  '14-day free returns',
  'Free upgrades at end of term',
]

export default function SlideProducts() {
  return (
    <div className="flex h-full flex-col justify-center px-12 md:px-20">
      <motion.span
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-accent"
      >
        Product Range
      </motion.span>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 100 }}
        className="text-3xl font-extrabold md:text-5xl"
      >
        Products Available for <span className="text-accent">Leasing</span>
      </motion.h2>

      {/* Product cards */}
      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-5">
        {products.map((p, i) => {
          const Icon = p.icon
          return (
            <GlassCard key={p.name} delay={0.3 + i * 0.08} glow={i === 3} className="p-4 text-center">
              <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-accent/15">
                <Icon className="h-6 w-6 text-accent" strokeWidth={2} />
              </div>
              <p className="text-sm font-bold text-text">{p.name}</p>
              <p className="mt-1 text-xs text-text-muted">{p.examples}</p>
              <p className="mt-2 text-lg font-extrabold text-accent">{p.from}</p>
            </GlassCard>
          )
        })}
      </div>

      {/* Features strip */}
      <GlassCard delay={0.8} className="mt-6 p-4">
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {features.map((f, i) => (
            <motion.div
              key={f}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 + i * 0.06 }}
              className="flex items-center gap-2 text-sm"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              <span className="text-text-sub">{f}</span>
            </motion.div>
          ))}
        </div>
      </GlassCard>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="mt-4 text-center text-xs text-text-muted"
      >
        Mix is 60% new, 40% certified refurbished. Average lease duration: 19 months.
      </motion.p>
    </div>
  )
}
