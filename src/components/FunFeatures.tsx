import { AnimatePresence, motion } from 'framer-motion'
import { useCallback, useRef, useState } from 'react'
import { COMPLIMENTS } from '../data/content'
import { useSound } from '../hooks/useSound'

export function FunFeatures() {
  const [secretRevealed, setSecretRevealed] = useState(false)
  const [compliment, setCompliment] = useState<string | null>(null)
  const [konami, setKonami] = useState(false)
  const cakeTaps = useRef(0)
  const { playSparkle } = useSound()

  const randomCompliment = useCallback(() => {
    const pick = COMPLIMENTS[Math.floor(Math.random() * COMPLIMENTS.length)]
    setCompliment(pick)
    playSparkle()
  }, [playSparkle])

  const handleLogoEgg = useCallback(() => {
    cakeTaps.current += 1
    if (cakeTaps.current >= 5) setKonami(true)
  }, [])

  return (
    <section id="fun" className="section-padding relative">
      <motion.div
        className="mx-auto max-w-3xl text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <h2 className="font-display text-3xl font-semibold text-purple-900 sm:text-4xl">
          Fun Stuff
        </h2>
        <p className="mt-2 font-body text-purple-700/75">Tap around. I dare you.</p>
      </motion.div>

      <motion.div className="mx-auto mt-10 flex max-w-lg flex-col items-center gap-6">
        <motion.button
          type="button"
          onClick={() => {
            setSecretRevealed(true)
            playSparkle()
          }}
          className="touch-target w-full max-w-xs rounded-full border-2 border-dashed border-red-300/80 bg-red-50/50 px-8 py-4 font-body font-bold text-red-500/90 sm:w-auto"
          whileHover={{ scale: 1.05, rotate: [-1, 1, -1] }}
          whileTap={{ scale: 0.95 }}
        >
          Do NOT Click
        </motion.button>

        <AnimatePresence>
          {secretRevealed && (
            <motion.p
              className="font-display text-2xl text-pink-600"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
            >
              Okay fine… you&apos;re really, really pretty. 😳
            </motion.p>
          )}
        </AnimatePresence>

        <motion.button
          type="button"
          onClick={randomCompliment}
          className="touch-target w-full max-w-xs rounded-full bg-gradient-to-br from-[#c4b5fd] to-[#f9a8d4] px-8 py-4 font-body font-semibold text-white shadow-md sm:w-auto"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
        >
          Random Compliment ✨
        </motion.button>

        <AnimatePresence mode="wait">
          {compliment && (
            <motion.p
              key={compliment}
              className="max-w-sm font-display text-xl italic text-purple-800"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              &ldquo;{compliment}&rdquo;
            </motion.p>
          )}
        </AnimatePresence>

        <motion.button
          type="button"
          onClick={handleLogoEgg}
          className="touch-target mt-4 text-4xl opacity-50 active:opacity-100"
          whileTap={{ scale: 0.9 }}
          aria-label="Easter egg"
        >
          🎂
        </motion.button>

        <AnimatePresence>
          {konami && (
            <motion.p
              className="text-sm font-body text-purple-600"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              🎉 You found the secret! You&apos;re officially VIP.
            </motion.p>
          )}
        </AnimatePresence>
      </motion.div>

      <p className="mt-8 text-center text-xs text-purple-500/60">
        Psst… try triple-tapping the letter section 💌
      </p>
    </section>
  )
}
