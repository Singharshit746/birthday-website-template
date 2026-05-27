import { motion } from 'framer-motion'
import { useMemo } from 'react'
import { FloatingParticles } from './FloatingParticles'

interface FinalScreenProps {
  visible: boolean
  particleCount?: number
}

/** Cinematic ending with stars and fade */
export function FinalScreen({ visible, particleCount = 24 }: FinalScreenProps) {
  const stars = useMemo(
    () =>
      Array.from({ length: particleCount > 12 ? 24 : 14 }, (_, i) => ({
        id: i,
        left: `${(i * 23 + 11) % 100}%`,
        top: `${(i * 17 + 5) % 100}%`,
        delay: (i % 5) * 0.4,
        duration: 2 + (i % 4),
      })),
    [particleCount],
  )

  if (!visible) return null

  return (
    <motion.section
      id="finale"
      className="section-padding safe-bottom relative flex min-h-app flex-col items-center justify-center text-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5 }}
    >
      <FloatingParticles count={particleCount} kinds={['star', 'heart', 'sparkle']} />

      {stars.map((s) => (
        <motion.span
          key={s.id}
          className="pointer-events-none absolute text-xs text-purple-400/80"
          style={{ left: s.left, top: s.top }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
          }}
          transition={{
            duration: s.duration,
            delay: s.delay,
            repeat: Infinity,
          }}
          aria-hidden
        >
          ✦
        </motion.span>
      ))}

      <motion.h2
        className="relative z-10 max-w-2xl px-2 font-display text-2xl font-semibold leading-snug text-purple-900 sm:text-4xl md:text-5xl"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 1 }}
      >
        Thanks for existing. The world feels softer with you in it.
      </motion.h2>

      <motion.p
        className="relative z-10 mt-8 px-4 font-body text-lg font-medium text-pink-600 sm:text-xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        Now reply to my text 😌
      </motion.p>

      <motion.div
        className="relative z-10 mt-12 text-5xl"
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        💌
      </motion.div>
    </motion.section>
  )
}
