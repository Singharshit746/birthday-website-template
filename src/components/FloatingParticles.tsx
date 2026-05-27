import { motion } from 'framer-motion'
import { useMemo } from 'react'
import { useReducedMotion } from '../hooks/useReducedMotion'

type ParticleKind = 'heart' | 'star' | 'sparkle'

const SYMBOLS: Record<ParticleKind, string[]> = {
  heart: ['💕', '💖', '💗', '♥'],
  star: ['✨', '⭐', '🌟'],
  sparkle: ['✦', '·', '✧'],
}

interface FloatingParticlesProps {
  count?: number
  kinds?: ParticleKind[]
}

/** Ambient floating hearts/stars — performance-limited particle count */
export function FloatingParticles({
  count = 18,
  kinds = ['heart', 'star', 'sparkle'],
}: FloatingParticlesProps) {
  const reduced = useReducedMotion()

  const particles = useMemo(
    () =>
      Array.from({ length: reduced ? 6 : count }, (_, i) => {
        const kind = kinds[i % kinds.length]
        const symbols = SYMBOLS[kind]
        return {
          id: i,
          symbol: symbols[i % symbols.length],
          left: `${(i * 17 + 7) % 100}%`,
          delay: (i * 0.4) % 5,
          duration: 8 + (i % 6),
          size: 0.7 + (i % 4) * 0.15,
        }
      }),
    [count, kinds, reduced],
  )

  if (reduced) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute select-none opacity-40"
          style={{
            left: p.left,
            fontSize: `${p.size}rem`,
            bottom: '-5%',
          }}
          animate={{
            y: [0, 'calc(var(--app-height) * -1.05)'],
            x: [0, Math.sin(p.id) * 30],
            opacity: [0, 0.6, 0.6, 0],
            rotate: [0, 360],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          {p.symbol}
        </motion.span>
      ))}
    </div>
  )
}
