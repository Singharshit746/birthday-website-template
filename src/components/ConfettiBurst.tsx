import { motion } from 'framer-motion'
import { useMemo } from 'react'
import { seededRandom } from '../lib/seededRandom'

const COLORS = ['#f472b6', '#c084fc', '#fbbf24', '#60a5fa', '#fb7185', '#a78bfa']

interface ConfettiBurstProps {
  active: boolean
  count?: number
}

interface ConfettiPiece {
  id: number
  left: number
  color: string
  delay: number
  rotate: number
  size: number
  drift: number
  fallY: number
  duration: number
}

function buildPieces(count: number): ConfettiPiece[] {
  return Array.from({ length: count }, (_, i) => {
    const r1 = seededRandom(i)
    const r2 = seededRandom(i + 100)
    const r3 = seededRandom(i + 200)
    const r4 = seededRandom(i + 300)
    const r5 = seededRandom(i + 400)
    const r6 = seededRandom(i + 500)

    return {
      id: i,
      left: r1 * 100,
      color: COLORS[i % COLORS.length],
      delay: r2 * 0.3,
      rotate: r3 * 360,
      size: 6 + r4 * 8,
      drift: (r5 - 0.5) * 200,
      fallY: 400 + r6 * 300,
      duration: 2 + r2 * 1.5,
    }
  })
}

export function ConfettiBurst({ active, count = 60 }: ConfettiBurstProps) {
  const pieces = useMemo(() => buildPieces(count), [count])

  if (!active) return null

  return (
    <motion.div className="pointer-events-none fixed inset-0 z-[80] overflow-hidden" aria-hidden>
      {pieces.map((p) => (
        <motion.div
          key={p.id}
          className="absolute top-1/2 rounded-sm"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size * 0.6,
            backgroundColor: p.color,
          }}
          initial={{ y: 0, opacity: 1, rotate: 0 }}
          animate={{
            y: [0, p.fallY],
            x: [0, p.drift],
            opacity: [1, 1, 0],
            rotate: p.rotate + 720,
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            ease: [0.2, 0.8, 0.2, 1],
          }}
        />
      ))}
    </motion.div>
  )
}
