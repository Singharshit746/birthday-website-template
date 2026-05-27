import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

interface TypingTextProps {
  text: string
  speedMs?: number
}

export function TypingText({ text, speedMs = 28 }: TypingTextProps) {
  const [displayed, setDisplayed] = useState('')

  useEffect(() => {
    let index = 0
    const interval = window.setInterval(() => {
      index += 1
      setDisplayed(text.slice(0, index))
      if (index >= text.length) window.clearInterval(interval)
    }, speedMs)

    return () => window.clearInterval(interval)
  }, [text, speedMs])

  return (
    <>
      {displayed}
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ repeat: Infinity, duration: 0.6 }}
        aria-hidden
      >
        |
      </motion.span>
    </>
  )
}
