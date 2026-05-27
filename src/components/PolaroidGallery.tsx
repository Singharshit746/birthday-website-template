import { motion } from 'framer-motion'

const PLACEHOLDERS = [
  { caption: 'Your smile (probably)', rotate: -4 },
  { caption: 'Us soon?', rotate: 3 },
  { caption: 'Golden hour vibes', rotate: -2 },
]

/** Polaroid-style placeholder gallery — swap images in public/photos/ */
export function PolaroidGallery() {
  return (
    <section className="section-padding pt-0">
      <motion.h2
        className="text-center font-display text-2xl text-purple-900 sm:text-3xl"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        Memories (coming soon)
      </motion.h2>
      <motion.div
        className="mx-auto mt-10 flex flex-wrap justify-center gap-6 sm:gap-8"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
      >
        {PLACEHOLDERS.map((item, i) => (
          <motion.figure
            key={item.caption}
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0 },
            }}
            className="w-44 rounded-sm bg-white p-3 pb-10 shadow-xl sm:w-52"
            style={{ rotate: item.rotate }}
            whileHover={{ scale: 1.05, rotate: 0, zIndex: 10 }}
          >
            <div
              className="flex aspect-square items-center justify-center bg-gradient-to-br from-purple-100 via-pink-50 to-blue-100"
              role="img"
              aria-label="Photo placeholder"
            >
              <span className="text-4xl opacity-60">{['📷', '🌸', '✨'][i]}</span>
            </div>
            <figcaption className="mt-3 text-center font-body text-sm text-purple-800/80">
              {item.caption}
            </figcaption>
          </motion.figure>
        ))}
      </motion.div>
    </section>
  )
}
