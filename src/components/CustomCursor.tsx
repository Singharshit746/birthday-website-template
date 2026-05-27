import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect } from 'react'

/** Heart-shaped custom cursor on desktop */
export function CustomCursor() {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 400, damping: 35 })
  const springY = useSpring(y, { stiffness: 400, damping: 35 })

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    if (!fine) return

    document.body.classList.add('custom-cursor')

    const move = (e: MouseEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
    }
    window.addEventListener('mousemove', move, { passive: true })

    return () => {
      window.removeEventListener('mousemove', move)
      document.body.classList.remove('custom-cursor')
    }
  }, [x, y])

  return (
    <motion.div
      className="pointer-events-none fixed z-[9999] hidden text-lg md:block"
      style={{ left: springX, top: springY, translateX: '-50%', translateY: '-50%' }}
      aria-hidden
    >
      💗
    </motion.div>
  )
}
