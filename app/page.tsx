'use client'

import { useEffect, useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

/* ── Flame Blue palette (landing only) ── */
const fb = {
  core: '#0088ff',
  hot: '#00bbff',
  bright: '#33ccff',
  deep: '#0055cc',
  glow: 'rgba(0, 136, 255, 0.35)',
  glowIntense: 'rgba(0, 170, 255, 0.5)',
  glowSubtle: 'rgba(0, 100, 220, 0.15)',
  surface: '#030810',
  border: '#0a1a30',
  borderLight: '#0d2240',
}

/* ── Floating orb component ── */
function Orb({ delay, size, x, y, duration }: { delay: number; size: number; x: string; y: string; duration: number }) {
  return (
    <motion.div
      className="pointer-events-none absolute rounded-full"
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{
        opacity: [0, 0.6, 0.3, 0.7, 0],
        scale: [0.5, 1, 0.8, 1.1, 0.5],
        y: [0, -30, 10, -20, 0],
      }}
      transition={{ duration, delay, repeat: Infinity, ease: 'easeInOut' }}
      style={{
        width: size,
        height: size,
        left: x,
        top: y,
        background: `radial-gradient(circle, ${fb.glowIntense}, transparent 70%)`,
        filter: `blur(${size * 0.4}px)`,
      }}
    />
  )
}

export default function LandingPage() {
  const [showError, setShowError] = useState(false)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    if (params.get('error') === 'invalid-link') {
      setShowError(true)
      window.history.replaceState({}, '', '/')
      const timer = setTimeout(() => setShowError(false), 4000)
      return () => clearTimeout(timer)
    }
  }, [])

  const orbs = useMemo(() => [
    { delay: 0, size: 120, x: '15%', y: '20%', duration: 8 },
    { delay: 2, size: 80, x: '75%', y: '15%', duration: 10 },
    { delay: 4, size: 150, x: '60%', y: '65%', duration: 12 },
    { delay: 1, size: 60, x: '25%', y: '70%', duration: 9 },
    { delay: 3, size: 100, x: '85%', y: '50%', duration: 11 },
    { delay: 5, size: 90, x: '40%', y: '85%', duration: 7 },
    { delay: 2.5, size: 70, x: '10%', y: '50%', duration: 13 },
  ], [])

  return (
    <main className="relative flex h-screen w-screen flex-col items-center justify-center overflow-hidden" style={{ backgroundColor: '#010409' }}>

      {/* ── Deep background gradient ── */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background: `
            radial-gradient(ellipse 80% 50% at 50% 50%, rgba(0, 50, 120, 0.12), transparent),
            radial-gradient(ellipse 60% 40% at 50% 45%, rgba(0, 80, 180, 0.08), transparent)
          `,
        }}
      />

      {/* ── Grid ── */}
      <div
        className="pointer-events-none fixed inset-0 z-0 animate-drift-up"
        style={{
          backgroundImage: `linear-gradient(${fb.border} 1px, transparent 1px), linear-gradient(90deg, ${fb.border} 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
          opacity: 0.04,
        }}
      />

      {/* ── Central flame glow ── */}
      <motion.div
        className="pointer-events-none fixed inset-0 z-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, delay: 0.3 }}
        style={{
          background: `
            radial-gradient(ellipse 500px 350px at 50% 42%, ${fb.glow}, transparent 70%),
            radial-gradient(ellipse 300px 200px at 50% 42%, ${fb.glowIntense}, transparent 60%)
          `,
        }}
      />

      {/* ── Floating orbs ── */}
      {orbs.map((orb, i) => (
        <Orb key={i} {...orb} />
      ))}

      {/* ── Blue light sweep ── */}
      <div
        className="pointer-events-none fixed inset-0 z-[5]"
        style={{
          background: `linear-gradient(90deg, transparent, ${fb.glowSubtle}, transparent)`,
          animation: 'sweep 18s ease-in-out infinite',
          opacity: 0.5,
        }}
      />

      {/* ── Film grain ── */}
      <div className="pointer-events-none fixed inset-0 z-[45]" style={{ opacity: 0.03 }}>
        <svg width="100%" height="100%">
          <filter id="landing-grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter="url(#landing-grain)" className="animate-grain" />
        </svg>
      </div>

      {/* ── Heavy vignette ── */}
      <div
        className="pointer-events-none fixed inset-0 z-40"
        style={{
          background: 'radial-gradient(circle at center, transparent 0%, transparent 30%, rgba(0, 0, 0, 0.5) 70%, rgba(0, 0, 0, 0.85) 100%)',
        }}
      />

      {/* ── Content ── */}
      <div className="relative z-10 flex flex-col items-center text-center px-6">

        {/* Accent line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 h-[2px] w-20 origin-center"
          style={{ backgroundColor: fb.core, boxShadow: `0 0 20px ${fb.glow}` }}
        />

        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, letterSpacing: '0.1em' }}
          animate={{ opacity: 1, letterSpacing: '0.3em' }}
          transition={{ delay: 0.4, duration: 1 }}
          className="mb-4 text-[11px] font-medium uppercase"
          style={{ color: fb.hot }}
        >
          Cinematic Presentations
        </motion.p>

        {/* Main title */}
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 50, damping: 16, delay: 0.6 }}
          className="text-6xl font-extrabold leading-[1.1] tracking-tight font-sora md:text-8xl"
        >
          <span className="text-white">Siva D.</span>
          <br />
          <span
            style={{
              color: fb.core,
              textShadow: `0 0 40px ${fb.glow}, 0 0 80px ${fb.glowSubtle}`,
            }}
          >
            Nithish
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-6 max-w-lg text-base text-text-sub md:text-lg leading-relaxed"
        >
          A platform to craft and share
          <span style={{ color: fb.bright }}> immersive</span>,
          <br />
          cinematic presentations.
        </motion.p>

        {/* Decorative divider with glow */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 1.4, duration: 0.8, ease: 'easeOut' }}
          className="mt-10 flex items-center gap-3"
        >
          <div className="h-px w-16" style={{ background: `linear-gradient(to right, transparent, ${fb.border})` }} />
          <div
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: fb.core, boxShadow: `0 0 8px ${fb.glow}` }}
          />
          <div className="h-px w-16" style={{ background: `linear-gradient(to left, transparent, ${fb.border})` }} />
        </motion.div>

        {/* Access badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.7 }}
          className="mt-10"
        >
          <div
            className="rounded-xl px-6 py-3 text-xs tracking-wide backdrop-blur-md"
            style={{
              backgroundColor: 'rgba(0, 50, 120, 0.12)',
              border: `1px solid ${fb.borderLight}`,
              color: fb.hot,
              boxShadow: `0 0 30px ${fb.glowSubtle}, inset 0 0 20px rgba(0, 80, 180, 0.05)`,
            }}
          >
            Presentations are accessible only via direct link
          </div>
        </motion.div>

        {/* Contact */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2, duration: 0.6 }}
          className="mt-4 text-xs text-text-muted"
        >
          Lost a link?{' '}
          <span
            className="cursor-pointer transition-colors duration-200 hover:underline"
            style={{ color: fb.core }}
            onMouseEnter={(e) => (e.currentTarget.style.color = fb.hot)}
            onMouseLeave={(e) => (e.currentTarget.style.color = fb.core)}
          >
            Contact me
          </span>
        </motion.p>
      </div>

      {/* ── Bottom accent line ── */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 2, delay: 1.5, ease: [0.22, 1, 0.36, 1] }}
        className="absolute bottom-0 left-0 z-50 h-[1px] w-full origin-left"
        style={{
          background: `linear-gradient(to right, transparent 5%, ${fb.core} 50%, transparent 95%)`,
          boxShadow: `0 0 15px ${fb.glow}`,
        }}
      />

      {/* ── Invalid link toast ── */}
      <AnimatePresence>
        {showError && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 120, damping: 18 }}
            className="fixed bottom-8 z-50 rounded-xl px-6 py-3 text-sm font-medium backdrop-blur-md"
            style={{
              backgroundColor: 'rgba(0, 30, 70, 0.8)',
              border: `1px solid ${fb.borderLight}`,
              color: fb.bright,
              boxShadow: `0 0 40px ${fb.glow}`,
            }}
          >
            I think you entered the wrong link
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}
