import { AnimatePresence, motion } from 'framer-motion'
import { useCallback, useState } from 'react'
import { ConfettiBurst } from './ConfettiBurst'
import { useSound } from '../hooks/useSound'

const CANDLE_COUNT = 5

interface BirthdayCakeProps {
  confettiCount?: number
  reduceMotion3d?: boolean
}

/** CSS 3D-style cake with blow-out candles */
export function BirthdayCake({ confettiCount = 60, reduceMotion3d = false }: BirthdayCakeProps) {
  const [blown, setBlown] = useState<Set<number>>(new Set())
  const [celebrated, setCelebrated] = useState(false)
  const { playBlow, playConfetti } = useSound()

  const blowCandle = useCallback(
    (index: number) => {
      if (blown.has(index)) return
      playBlow()
      const next = new Set(blown)
      next.add(index)
      setBlown(next)
      if (next.size === CANDLE_COUNT) {
        setTimeout(() => {
          setCelebrated(true)
          playConfetti()
        }, 400)
      }
    },
    [blown, playBlow, playConfetti],
  )

  return (
    <section id="cake" className="section-padding relative flex flex-col items-center">
      <motion.h2
        className="font-display text-3xl font-semibold text-purple-900 sm:text-4xl"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Make a wish 🕯️
      </motion.h2>
      <p className="mt-2 font-body text-purple-700/80">Tap each candle to blow it out</p>

      <motion.div
        className="cake-scene relative mt-12"
        style={{ perspective: '800px' }}
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
      >
        {/* Candles row */}
        <div className="relative z-20 mx-auto flex justify-center gap-3 sm:gap-5">
          {Array.from({ length: CANDLE_COUNT }, (_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => blowCandle(i)}
              className="touch-target group flex flex-col items-center justify-end p-2 focus:outline-none active:scale-95"
              aria-label={`Blow out candle ${i + 1}`}
            >
              <AnimatePresence>
                {!blown.has(i) && (
                  <motion.div
                    className="relative mb-1"
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <motion.div
                      className="h-6 w-2 rounded-full bg-gradient-to-t from-orange-400 to-yellow-200 sm:h-8"
                      animate={{ scaleY: [1, 1.15, 1], opacity: [0.9, 1, 0.9] }}
                      transition={{ repeat: Infinity, duration: 0.4 + i * 0.05 }}
                      style={{ transformOrigin: 'bottom' }}
                    />
                    <motion.div
                      className="absolute -top-1 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-orange-300 blur-[2px]"
                      animate={{ y: [0, -2, 0] }}
                      transition={{ repeat: Infinity, duration: 0.3 }}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
              <div className="h-14 w-1.5 rounded-full bg-gradient-to-b from-amber-100 to-amber-200 sm:h-16" />
            </button>
          ))}
        </div>

        {/* Cake layers — faux 3D */}
        <motion.div
          className="relative mx-auto w-56 sm:w-72"
          animate={reduceMotion3d ? undefined : { rotateX: [2, -2, 2] }}
          transition={
            reduceMotion3d ? undefined : { repeat: Infinity, duration: 6, ease: 'easeInOut' }
          }
          style={reduceMotion3d ? undefined : { transformStyle: 'preserve-3d' }}
        >
          <motion.div
            className="absolute -inset-x-4 top-8 h-8 rounded-[50%] bg-pink-300/40 blur-md"
            aria-hidden
          />
          <motion.div className="relative rounded-2xl border-4 border-pink-200 bg-gradient-to-b from-pink-200 to-pink-300 px-2 py-6 shadow-xl sm:py-8">
            <div className="absolute -top-3 left-2 right-2 h-6 rounded-full bg-white/60" />
            <div className="mx-auto h-4 w-[90%] rounded-full bg-pink-100/80" />
            <p className="mt-4 text-center font-display text-xl text-pink-800">♡ sweet ♡</p>
          </motion.div>
          <motion.div
            className="mx-auto -mt-2 h-6 w-[85%] rounded-b-3xl bg-gradient-to-b from-rose-300 to-rose-400 shadow-inner"
            style={{ transform: 'translateZ(-10px) rotateX(8deg)' }}
          />
          <motion.div
            className="mx-auto h-8 w-[75%] rounded-b-[2rem] bg-gradient-to-b from-purple-300 to-purple-400 shadow-lg"
            style={{ transform: 'translateZ(-20px) rotateX(12deg)' }}
          />
        </motion.div>
      </motion.div>

      <ConfettiBurst active={celebrated} count={confettiCount} />

      <AnimatePresence>
        {celebrated && (
          <motion.p
            className="mt-10 max-w-md text-center font-display text-2xl italic text-pink-700 sm:text-3xl"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 200 }}
          >
            Okay now make a wish… preferably involving me. 😌
          </motion.p>
        )}
      </AnimatePresence>
    </section>
  )
}
