import { motion } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'

const MUSIC_SRC = '/music/lofi.mp3'
const DEFAULT_VOLUME = 0.5

/**
 * Plays only public/music/lofi.mp3 — add your track there before deploy.
 */
export function MusicToggle() {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [playing, setPlaying] = useState(false)
  const [loadError, setLoadError] = useState(false)

  const resetLevels = useCallback((audio: HTMLAudioElement) => {
    audio.volume = DEFAULT_VOLUME
    audio.playbackRate = 1
    audio.preservesPitch = true
    if ('mozPreservesPitch' in audio) {
      ;(audio as HTMLAudioElement & { mozPreservesPitch: boolean }).mozPreservesPitch = true
    }
    if ('webkitPreservesPitch' in audio) {
      ;(audio as HTMLAudioElement & { webkitPreservesPitch: boolean }).webkitPreservesPitch = true
    }
  }, [])

  useEffect(() => {
    const audio = new Audio(MUSIC_SRC)
    audio.loop = true
    audio.preload = 'auto'
    resetLevels(audio)
    audio.setAttribute('playsinline', 'true')
    audio.setAttribute('webkit-playsinline', 'true')

    const onError = () => setLoadError(true)
    const onPause = () => {
      // Sync UI when iOS/Safari pauses audio (background tab, focus, etc.)
      setPlaying(false)
    }

    audio.addEventListener('error', onError)
    audio.addEventListener('pause', onPause)

    audioRef.current = audio

    return () => {
      audio.removeEventListener('error', onError)
      audio.removeEventListener('pause', onPause)
      audio.pause()
      audio.removeAttribute('src')
      audio.load()
      audioRef.current = null
    }
  }, [resetLevels])

  const playMusic = useCallback(async () => {
    const audio = audioRef.current
    if (!audio || loadError) return

    resetLevels(audio)

    try {
      await audio.play()
      setPlaying(true)
    } catch {
      setPlaying(false)
    }
  }, [loadError, resetLevels])

  const pauseMusic = useCallback(() => {
    audioRef.current?.pause()
    setPlaying(false)
  }, [])

  const toggle = useCallback(() => {
    if (playing) pauseMusic()
    else void playMusic()
  }, [playing, pauseMusic, playMusic])

  return (
    <motion.button
      type="button"
      onClick={toggle}
      disabled={loadError}
      className="touch-target fixed-safe-top-right z-50 flex min-h-[48px] items-center gap-2 rounded-full border border-white/50 bg-white/50 px-4 py-2.5 text-sm font-medium text-purple-800 shadow-lg backdrop-blur-md transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-60 sm:bg-white/40"
      whileHover={{ scale: loadError ? 1 : 1.05 }}
      whileTap={{ scale: loadError ? 1 : 0.95 }}
      aria-label={loadError ? 'Music file missing' : playing ? 'Pause music' : 'Play music'}
    >
      <span className="text-base">{loadError ? '⚠️' : playing ? '🎵' : '🔇'}</span>
      <span className="text-xs sm:text-sm">
        {loadError ? 'No track' : playing ? 'Music on' : 'Play music'}
      </span>
    </motion.button>
  )
}
