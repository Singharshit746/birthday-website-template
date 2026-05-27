import { motion } from 'framer-motion'
import { REASONS } from '../data/content'

/** Animated flirty reason cards */
export function ReasonsSection() {
  return (
    <section id="reasons" className="section-padding relative">
      <motion.div
        className="mx-auto max-w-5xl text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: '-80px' }}
      >
        <h2 className="font-display text-3xl font-semibold text-purple-900 sm:text-4xl">
          Reasons I Like You
        </h2>
        <p className="mt-2 font-body text-purple-700/75">(yes, there are more)</p>
      </motion.div>

      <div className="mx-auto mt-12 grid max-w-5xl gap-5 sm:grid-cols-2 lg:gap-6">
        {REASONS.map((reason, i) => (
          <motion.article
            key={reason.text}
            className="group glass cursor-default p-6 text-left transition-colors hover:border-pink-200/60 hover:bg-white/40 sm:p-8"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ delay: i * 0.1 }}
            whileHover={{
              y: -8,
              rotateX: 2,
              rotateY: i % 2 === 0 ? -2 : 2,
              boxShadow: '0 25px 50px rgba(192,132,252,0.2)',
            }}
          >
            <motion.span className="text-3xl" whileHover={{ scale: 1.3, rotate: 12 }}>
              {reason.emoji}
            </motion.span>
            <p className="mt-4 font-display text-xl leading-snug text-purple-900 sm:text-2xl">
              {reason.text}
            </p>
            <motion.div
              className="mt-4 h-0.5 bg-gradient-to-r from-pink-400 to-purple-400"
              initial={{ width: 0 }}
              whileHover={{ width: '100%' }}
              transition={{ duration: 0.4 }}
            />
          </motion.article>
        ))}
      </div>
    </section>
  )
}
