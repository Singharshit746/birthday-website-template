import { AnimatePresence } from 'framer-motion'
import { useCallback, useEffect, useState } from 'react'
import { Balloons } from './components/Balloons'
import { BirthdayCake } from './components/BirthdayCake'
import { CustomCursor } from './components/CustomCursor'
import { FinalScreen } from './components/FinalScreen'
import { FloatingParticles } from './components/FloatingParticles'
import { FunFeatures } from './components/FunFeatures'
import { FutureSection } from './components/FutureSection'
import { HeroSection } from './components/HeroSection'
import { LetterSection } from './components/LetterSection'
import { LoadingScreen } from './components/LoadingScreen'
import { MouseGlow } from './components/MouseGlow'
import { MusicToggle } from './components/MusicToggle'
import { PolaroidGallery } from './components/PolaroidGallery'
import { ReasonsSection } from './components/ReasonsSection'
import { useDeviceProfile } from './hooks/useDeviceProfile'
import { useFinaleOnScroll } from './hooks/useFinaleOnScroll'
import { useIOSViewport } from './hooks/useIOSViewport'
import { useTouchTripleTap } from './hooks/useTouchTripleTap'
import { showToast } from './lib/toast'

function App() {
  const [loading, setLoading] = useState(true)
  const [showFinale, setShowFinale] = useState(false)
  const device = useDeviceProfile()

  useIOSViewport()

  useEffect(() => {
    document.documentElement.classList.toggle('ios', device.isIOS)
  }, [device.isIOS])

  const revealFinale = useCallback(() => {
    setShowFinale(true)
  }, [])

  useFinaleOnScroll(revealFinale, showFinale)

  const scrollToCake = useCallback(() => {
    document.getElementById('cake')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  const showLetterEgg = useCallback(() => {
    showToast('You. Are. Adorable. 💕')
  }, [])

  const registerLetterTap = useTouchTripleTap(showLetterEgg)

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <>
          <MusicToggle />
          {!device.isTouch && (
            <>
              <CustomCursor />
              <MouseGlow />
            </>
          )}
          <FloatingParticles count={device.particles} />
          <Balloons count={device.balloons} />

          <main className="relative z-10">
            <HeroSection onStart={scrollToCake} sparkleCount={device.sparkles} />
            <BirthdayCake confettiCount={device.confetti} reduceMotion3d={device.isMobile} />
            <ReasonsSection />
            <FutureSection />
            <PolaroidGallery />
            <section id="letter" onClick={registerLetterTap} aria-label="Birthday letter">
              <LetterSection />
            </section>
            <FunFeatures />
            <FinalScreen visible={showFinale} particleCount={device.particles} />
          </main>
        </>
      )}
    </>
  )
}

export default App
