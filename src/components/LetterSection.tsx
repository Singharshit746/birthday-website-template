import { motion } from 'framer-motion'
import { LETTER } from '../data/content'

const paragraphs = LETTER.split('\n\n')

export function LetterSection() {
  return (
    <div className="section-padding">
      <motion.div
        className="mx-auto max-w-2xl"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="mb-8 text-center font-display text-3xl font-semibold text-purple-900 sm:text-4xl">
          A little letter for you
        </h2>

        <motion.div
          className="glass relative overflow-hidden p-8 sm:p-10"
          whileHover={{ scale: 1.01 }}
          transition={{ type: 'spring', stiffness: 300 }}
        >
          <motion.div
            className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-pink-300/30 blur-2xl"
            aria-hidden
          />
          <motion.div
            className="pointer-events-none absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-purple-300/30 blur-2xl"
            aria-hidden
          />

          <div className="relative space-y-5 font-body text-base leading-relaxed text-purple-900/90 sm:text-lg">
            {paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <motion.div
            className="mt-8 text-right font-display text-2xl text-pink-500"
            animate={{ rotate: [-2, 2, -2] }}
            transition={{ repeat: Infinity, duration: 4 }}
            aria-hidden
          >
            ♡
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  )
}
