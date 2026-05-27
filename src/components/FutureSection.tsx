import { motion } from 'framer-motion'
import { FUTURE_ADVENTURES } from '../data/content'

/** Future-oriented adventure cards — talking-stage friendly */
export function FutureSection() {
  return (
    <section id="future" className="section-padding relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-blue-50/30 to-transparent" />

      <motion.div
        className="relative mx-auto max-w-5xl text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <span className="font-body text-sm font-semibold uppercase tracking-widest text-blue-500">
          Still writing our story
        </span>
        <h2 className="mt-2 font-display text-3xl font-semibold text-purple-900 sm:text-4xl">
          Potential Future Adventures
        </h2>
      </motion.div>

      <motion.div
        className="relative mx-auto mt-12 flex max-w-4xl flex-wrap justify-center gap-4"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.12 } },
        }}
      >
        {FUTURE_ADVENTURES.map((item) => (
          <motion.div
            key={item.title}
            variants={{
              hidden: { opacity: 0, scale: 0.85, y: 20 },
              visible: { opacity: 1, scale: 1, y: 0 },
            }}
            className="w-full max-w-[200px] rounded-2xl border border-white/60 bg-white/50 p-5 text-center shadow-md backdrop-blur-sm sm:w-[calc(50%-0.5rem)] md:max-w-[180px]"
            whileHover={{
              y: -6,
              scale: 1.03,
              boxShadow: '0 12px 30px rgba(96,165,250,0.25)',
            }}
          >
            <motion.span
              className="inline-block text-4xl"
              animate={{ y: [0, -4, 0] }}
              transition={{ repeat: Infinity, duration: 2.5 }}
            >
              {item.icon}
            </motion.span>
            <h3 className="mt-3 font-body text-sm font-bold text-purple-900">{item.title}</h3>
            <p className="mt-1 font-body text-xs leading-relaxed text-purple-700/70">{item.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
