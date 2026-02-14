'use client'

import { useCallback, useEffect, useState, type ComponentType } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

import FilmGrain from '@/components/effects/FilmGrain'
import GridBackground from '@/components/effects/GridBackground'
import Vignette from '@/components/effects/Vignette'

const slideVariants = {
  enter: (dir: number) => ({
    x: dir > 0 ? '100%' : '-100%',
    opacity: 0,
  }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({
    x: dir > 0 ? '-100%' : '100%',
    opacity: 0,
  }),
}

interface PresentationShellProps {
  slides: ComponentType[]
}

export default function PresentationShell({ slides }: PresentationShellProps) {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)

  const go = useCallback(
    (next: number) => {
      if (next < 0 || next >= slides.length || next === index) return
      setDirection(next > index ? 1 : -1)
      setIndex(next)
    },
    [index, slides.length]
  )

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ') {
        e.preventDefault()
        go(index + 1)
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault()
        go(index - 1)
      } else if (e.key === 'Home') {
        go(0)
      } else if (e.key === 'End') {
        go(slides.length - 1)
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [index, go, slides.length])

  const Slide = slides[index]

  return (
    <main className="relative h-screen w-screen overflow-hidden bg-black">
      {/* Cinematic layers */}
      <GridBackground />
      <Vignette />
      <FilmGrain />

      {/* Slide content */}
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={index}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ type: 'spring', stiffness: 100, damping: 22 }}
          className="absolute inset-0 z-10"
        >
          <Slide />
        </motion.div>
      </AnimatePresence>

      {/* Progress bar */}
      <div className="absolute bottom-0 left-0 z-50 h-[2px] w-full bg-border">
        <motion.div
          className="h-full bg-accent"
          initial={false}
          animate={{ width: `${((index + 1) / slides.length) * 100}%` }}
          transition={{ type: 'spring', stiffness: 120, damping: 20 }}
        />
      </div>

      {/* Slide counter */}
      <div className="absolute bottom-4 right-6 z-50 text-xs text-text-muted font-mono">
        {index + 1} / {slides.length}
      </div>

      {/* Nav dots */}
      <div className="absolute bottom-4 left-1/2 z-50 flex -translate-x-1/2 gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => go(i)}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === index ? 'w-6 bg-accent' : 'w-2 bg-text-muted/30 hover:bg-text-muted/60'
            }`}
          />
        ))}
      </div>
    </main>
  )
}
