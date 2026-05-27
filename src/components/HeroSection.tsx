import { motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import { HERO_SUBLINE, RECIPIENT_NAME } from '../data/content'
import { TypingText } from './TypingText'

const SPARKLE_ICONS = ['✨', '💗', '⭐'] as const

interface HeroSectionProps {
  onStart: () => void
  sparkleCount?: number
}

export function HeroSection({ onStart, sparkleCount = 12 }: HeroSectionProps) {
  const [showSub, setShowSub] = useState(false)

  useEffect(() => {
    const timer = window.setTimeout(() => setShowSub(true), 800)
    return () => window.clearTimeout(timer)
  }, [])

  const sparkles = useMemo(
    () =>
      Array.from({ length: sparkleCount }, (_, i) => ({
        id: i,
        top: `${15 + ((i * 7) % 70)}%`,
        left: `${5 + ((i * 11) % 90)}%`,
        icon: SPARKLE_ICONS[i % SPARKLE_ICONS.length],
      })),
    [sparkleCount],
  )

  return (
    <section
      id="hero"
      className="section-padding safe-top relative flex min-h-app flex-col items-center justify-center text-center"
    >
      {sparkles.map((s) => (
        <motion.span
          key={s.id}
          className="pointer-events-none absolute text-lg sm:text-xl"
          style={{ top: s.top, left: s.left }}
          animate={{
            scale: [0.8, 1.2, 0.8],
            opacity: [0.3, 1, 0.3],
            rotate: [0, 180],
          }}
          transition={{ duration: 2 + s.id * 0.2, repeat: Infinity }}
          aria-hidden
        >
          {s.icon}
        </motion.span>
      ))}

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        className="relative z-10 max-w-3xl px-2"
      >
        <motion.p
          className="mb-3 font-body text-sm font-semibold uppercase tracking-[0.25em] text-pink-500/90"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          A tiny surprise for you
        </motion.p>

        <h1 className="font-display text-3xl font-bold leading-[1.15] text-purple-900 sm:text-5xl md:text-6xl">
          <span className="text-gradient">Happy Birthday,</span>
          <br />
          <motion.span
            className="inline-block"
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            {RECIPIENT_NAME} 🎂
          </motion.span>
        </h1>

        <motion.p
          className="mx-auto mt-6 max-w-xl font-body text-base leading-relaxed text-purple-800/85 sm:text-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: showSub ? 1 : 0 }}
        >
          {showSub && <TypingText text={HERO_SUBLINE} />}
        </motion.p>

        <motion.button
          type="button"
          onClick={onStart}
          className="touch-target group relative mt-10 overflow-hidden rounded-full bg-gradient-to-r from-pink-400 via-purple-400 to-violet-400 px-10 py-4 font-body text-base font-semibold text-white shadow-lg shadow-pink-300/40 sm:text-lg"
          whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(244,114,182,0.4)' }}
          whileTap={{ scale: 0.97 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
        >
          <span className="relative z-10">Start the Surprise ✨</span>
          <motion.span
            className="absolute inset-0 bg-white/20"
            initial={{ x: '-100%' }}
            whileHover={{ x: '100%' }}
            transition={{ duration: 0.5 }}
          />
        </motion.button>
      </motion.div>

      <motion.div
        className="safe-bottom absolute bottom-4 left-1/2 -translate-x-1/2 pb-2"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
        aria-hidden
      >
        <span className="text-2xl opacity-50">↓</span>
      </motion.div>
    </section>
  )
}
