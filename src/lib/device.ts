export interface DeviceProfile {
  isIOS: boolean
  isMobile: boolean
  isTouch: boolean
  particles: number
  confetti: number
  balloons: number
  sparkles: number
}

export function detectDeviceProfile(): DeviceProfile {
  const ua = navigator.userAgent
  const isIOS =
    /iPhone|iPad|iPod/i.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  const isTouch = window.matchMedia('(pointer: coarse)').matches
  const isMobile = isIOS || isTouch || window.matchMedia('(max-width: 480px)').matches

  return {
    isIOS,
    isMobile,
    isTouch,
    particles: isMobile ? 10 : 18,
    confetti: isMobile ? 32 : 60,
    balloons: isMobile ? 5 : 8,
    sparkles: isMobile ? 6 : 12,
  }
}
