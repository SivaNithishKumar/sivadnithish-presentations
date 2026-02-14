'use client'

import { motion } from 'framer-motion'

export default function SlideCTA() {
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
        The category is <span className="text-accent">empty</span>.
        <br />
        The tech is <span className="text-accent">ready</span>.
        <br />
        The model <span className="text-accent">works</span>.
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8, type: 'spring', stiffness: 120 }}
        className="mt-10 text-xl font-bold text-text md:text-2xl"
      >
        Let&apos;s build this.
      </motion.p>
    </div>
  )
}
