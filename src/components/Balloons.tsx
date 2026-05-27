import { motion } from 'framer-motion'
import { useCallback, useMemo, useState } from 'react'
import { useSound } from '../hooks/useSound'

const BALLOON_COLORS = [
  'from-pink-400 to-rose-400',
  'from-purple-400 to-violet-400',
  'from-blue-400 to-sky-400',
  'from-amber-300 to-orange-300',
  'from-fuchsia-400 to-pink-400',
]

interface Balloon {
  id: number
  left: number
  color: string
  delay: number
}

interface BalloonsProps {
  count?: number
}

/** Pop-able floating balloons */
export function Balloons({ count = 8 }: BalloonsProps) {
  const { playPop } = useSound()
  const [popped, setPopped] = useState<Set<number>>(new Set())

  const balloons: Balloon[] = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.round(((i + 1) / (count + 1)) * 85) + 5,
        color: BALLOON_COLORS[i % BALLOON_COLORS.length],
        delay: i * 0.3,
      })),
    [count],
  )

  const pop = useCallback(
    (id: number) => {
      playPop()
      setPopped((prev) => new Set(prev).add(id))
    },
    [playPop],
  )

  return (
    <div className="pointer-events-none fixed inset-0 z-[5] overflow-hidden" aria-hidden>
      {balloons.map(
        (b) =>
          !popped.has(b.id) && (
            <motion.button
              key={b.id}
              type="button"
              className="touch-target pointer-events-auto absolute bottom-0 flex flex-col items-center justify-end p-3 focus:outline-none active:scale-90"
              style={{ left: `${b.left}%` }}
              initial={{ y: 'calc(var(--app-height) + 20px)' }}
              animate={{ y: ['calc(var(--app-height) + 20px)', 'calc(var(--app-height) * -0.15)'] }}
              transition={{
                duration: 14 + b.id,
                delay: b.delay,
                repeat: Infinity,
                ease: 'linear',
              }}
              onClick={() => pop(b.id)}
              whileHover={{ scale: 1.1 }}
              aria-label="Pop balloon"
            >
              <motion.span
                className={`h-16 w-12 rounded-full bg-gradient-to-b ${b.color} shadow-lg sm:h-[4.5rem] sm:w-14`}
                animate={{ x: [0, 8, -8, 0] }}
                transition={{ repeat: Infinity, duration: 3 }}
              />
              <span className="mt-1 h-8 w-px bg-purple-300/60" />
            </motion.button>
          ),
      )}
      {/* Pop particles */}
      {Array.from(popped).map((id) => (
        <PopBurst key={id} left={Math.round(((id + 1) / (count + 1)) * 85) + 5} />
      ))}
    </div>
  )
}

function PopBurst({ left }: { left: number }) {
  return (
    <motion.div
      className="pointer-events-none absolute text-2xl"
      style={{ left: `${left}%`, top: '30%' }}
      initial={{ scale: 0, opacity: 1 }}
      animate={{ scale: 2, opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      💥✨
    </motion.div>
  )
}
