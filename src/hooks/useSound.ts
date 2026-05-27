import { useCallback, useRef } from 'react'

/** Lightweight Web Audio helpers for pop / blow / sparkle SFX */
export function useSound() {
  const ctxRef = useRef<AudioContext | null>(null)

  const getCtx = useCallback(() => {
    if (!ctxRef.current) {
      ctxRef.current = new (
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      )()
    }
    return ctxRef.current
  }, [])

  const playTone = useCallback(
    (freq: number, duration: number, type: OscillatorType = 'sine', gain = 0.08) => {
      try {
        const ctx = getCtx()
        if (ctx.state === 'suspended') void ctx.resume()
        const osc = ctx.createOscillator()
        const g = ctx.createGain()
        osc.type = type
        osc.frequency.value = freq
        g.gain.setValueAtTime(gain, ctx.currentTime)
        g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration)
        osc.connect(g)
        g.connect(ctx.destination)
        osc.start()
        osc.stop(ctx.currentTime + duration)
      } catch {
        /* Audio may be blocked until user gesture */
      }
    },
    [getCtx],
  )

  const playPop = useCallback(() => {
    playTone(520, 0.08, 'triangle', 0.06)
    setTimeout(() => playTone(780, 0.06, 'sine', 0.04), 30)
  }, [playTone])

  const playBlow = useCallback(() => {
    playTone(180, 0.15, 'sine', 0.05)
    playTone(120, 0.2, 'triangle', 0.03)
  }, [playTone])

  const playSparkle = useCallback(() => {
    ;[880, 1100, 1320].forEach((f, i) => {
      setTimeout(() => playTone(f, 0.12, 'sine', 0.04), i * 60)
    })
  }, [playTone])

  const playConfetti = useCallback(() => {
    for (let i = 0; i < 6; i++) {
      setTimeout(() => playTone(400 + i * 80, 0.1, 'sine', 0.03), i * 40)
    }
  }, [playTone])

  return { playPop, playBlow, playSparkle, playConfetti }
}
