import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from './gsap'
import { setLenis } from './lenis'

// Lenis drives scrolling; GSAP's ticker drives Lenis; ScrollTrigger listens to Lenis.
// This is the officially recommended integration and keeps pinned/scrubbed animations in sync.
export function useSmoothScroll(disabled) {
  useEffect(() => {
    if (disabled) { setLenis(null); return }

    const lenis = new Lenis({ duration: 1.1, smoothWheel: true, wheelMultiplier: 1, touchMultiplier: 1.4 })
    setLenis(lenis)

    const onScroll = () => ScrollTrigger.update()
    lenis.on('scroll', onScroll)

    const tick = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(tick)
      lenis.off('scroll', onScroll)
      lenis.destroy()
      setLenis(null)
    }
  }, [disabled])
}
