'use client'

import { motion, type Variants } from 'framer-motion'
import { cn } from '@/lib/utils'

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30, scale: 0.96 },
  visible: { opacity: 1, y: 0, scale: 1 },
}

interface GlassCardProps {
  children: React.ReactNode
  className?: string
  delay?: number
  glow?: boolean
}

export default function GlassCard({ children, className, delay = 0, glow }: GlassCardProps) {
  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      transition={{ type: 'spring', stiffness: 120, damping: 20, delay }}
      className={cn(
        'glass rounded-2xl p-6',
        glow && 'glow',
        className
      )}
    >
      {children}
    </motion.div>
  )
}
