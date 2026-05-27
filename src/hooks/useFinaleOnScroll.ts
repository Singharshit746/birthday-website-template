import { useEffect } from 'react'

export function useFinaleOnScroll(onReachEnd: () => void, enabled: boolean) {
  useEffect(() => {
    if (enabled) return

    const handleScroll = () => {
      const scrollY = window.scrollY
      const viewportH = window.visualViewport?.height ?? window.innerHeight
      const docH = document.documentElement.scrollHeight

      if (viewportH + scrollY >= docH - 120) {
        onReachEnd()
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    window.visualViewport?.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.visualViewport?.removeEventListener('scroll', handleScroll)
    }
  }, [enabled, onReachEnd])
}
