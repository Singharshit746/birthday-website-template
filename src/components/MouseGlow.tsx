import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect } from 'react'

/** Soft cursor-follow glow for dreamy atmosphere */
export function MouseGlow() {
  const x = useMotionValue(-200)
  const y = useMotionValue(-200)
  const springX = useSpring(x, { stiffness: 120, damping: 25 })
  const springY = useSpring(y, { stiffness: 120, damping: 25 })

  useEffect(() => {
    const move = (e: MouseEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
    }
    window.addEventListener('mousemove', move, { passive: true })
    return () => window.removeEventListener('mousemove', move)
  }, [x, y])

  return (
    <motion.div
      className="pointer-events-none fixed z-[1] hidden h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30 mix-blend-multiply blur-3xl md:block"
      style={{
        left: springX,
        top: springY,
        background:
          'radial-gradient(circle, rgba(244,114,182,0.5) 0%, rgba(196,181,253,0.3) 40%, transparent 70%)',
      }}
      aria-hidden
    />
  )
}
