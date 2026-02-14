'use client'

import { motion } from 'framer-motion'

export default function SlideTitle() {
  return (
    <div className="flex h-full flex-col items-center justify-center text-center px-8">
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="mb-8 h-[2px] w-24 origin-center bg-accent"
      />

      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 80, damping: 20, delay: 0.3 }}
        className="text-5xl font-extrabold leading-tight tracking-tight md:text-7xl"
      >
        <span className="text-accent">Raylo</span>
        <span className="text-text"> &times; Just Move In</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.8 }}
        className="mt-6 max-w-xl text-lg text-text-sub md:text-xl"
      >
        Should JMI partner with Raylo to offer{' '}
        <span className="font-bold text-accent">tech leasing</span> to UK home movers?
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="mt-8 text-sm text-text-muted"
      >
        February 2026 &nbsp;|&nbsp; For Internal Team Review
      </motion.div>
    </div>
  )
}
