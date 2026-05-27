import { motion } from 'framer-motion'

interface LoadingScreenProps {
  onComplete: () => void
}

/** Personalized loading screen with typing effect */
export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  return (
    <motion.div
      className="safe-top safe-bottom fixed inset-0 z-[100] flex min-h-app flex-col items-center justify-center bg-gradient-to-br from-purple-100 via-pink-50 to-blue-100 px-6"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      <motion.div
        className="text-5xl sm:text-6xl"
        animate={{ scale: [1, 1.15, 1], rotate: [0, 5, -5, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        🎁
      </motion.div>
      <motion.h1
        className="font-display mt-6 text-3xl font-semibold text-purple-800 sm:text-4xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        Something special is loading...
      </motion.h1>
      <motion.p
        className="mt-3 font-body text-sm text-purple-600/80"
        initial={{ width: 0 }}
        animate={{ width: 'auto' }}
      >
        <TypingDots />
      </motion.p>
      <div className="mt-8 h-1 w-48 overflow-hidden rounded-full bg-white/50">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-pink-400 to-purple-400"
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 2.2, ease: 'easeInOut' }}
          onAnimationComplete={onComplete}
        />
      </div>
    </motion.div>
  )
}

function TypingDots() {
  return (
    <motion.span
      animate={{ opacity: [0.4, 1, 0.4] }}
      transition={{ duration: 1.2, repeat: Infinity }}
    >
      for someone amazing
    </motion.span>
  )
}
