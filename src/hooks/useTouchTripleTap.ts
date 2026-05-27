import { useCallback, useRef } from 'react'

/** Reliable triple-tap on iOS (click alone can be flaky) */
export function useTouchTripleTap(onTriple: () => void, windowMs = 700) {
  const count = useRef(0)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const registerTap = useCallback(() => {
    count.current += 1
    if (timer.current) clearTimeout(timer.current)
    if (count.current >= 3) {
      onTriple()
      count.current = 0
      return
    }
    timer.current = setTimeout(() => {
      count.current = 0
    }, windowMs)
  }, [onTriple, windowMs])

  return registerTap
}
