import { useEffect } from 'react'

/**
 * Fixes 100vh jumps when Safari’s URL bar shows/hides (iPhone).
 * Sets --app-height from visualViewport when available.
 */
export function useIOSViewport() {
  useEffect(() => {
    const setAppHeight = () => {
      const height = window.visualViewport?.height ?? window.innerHeight
      document.documentElement.style.setProperty('--app-height', `${height}px`)
    }

    setAppHeight()

    window.visualViewport?.addEventListener('resize', setAppHeight)
    window.visualViewport?.addEventListener('scroll', setAppHeight)
    window.addEventListener('resize', setAppHeight)
    window.addEventListener('orientationchange', setAppHeight)

    return () => {
      window.visualViewport?.removeEventListener('resize', setAppHeight)
      window.visualViewport?.removeEventListener('scroll', setAppHeight)
      window.removeEventListener('resize', setAppHeight)
      window.removeEventListener('orientationchange', setAppHeight)
    }
  }, [])
}
