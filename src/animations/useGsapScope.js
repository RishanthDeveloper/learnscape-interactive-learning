import { useLayoutEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from './gsap'
import { useApp } from '../context/AppContext'

// Runs `setup` inside a gsap.context scoped to the returned ref.
// Everything created inside (tweens, ScrollTriggers) is reverted on unmount; `setup` may also return a cleanup fn
// (used to revert gsap.matchMedia()).
// Skipped entirely when the user prefers reduced motion, so content is simply visible.
export function useGsapScope(setup, deps = []) {
  const scope = useRef(null)
  const { reduceMotion } = useApp()

  useLayoutEffect(() => {
    if (reduceMotion || !scope.current) return
    let cleanup
    const ctx = gsap.context(() => { cleanup = setup(scope.current) }, scope)
    return () => { if (typeof cleanup === 'function') cleanup(); ctx.revert() }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduceMotion, ...deps])

  return scope
}

// Generic scroll reveals: [data-reveal] fades/slides in, [data-stagger] staggers its children.
export function usePageReveal(deps = []) {
  return useGsapScope(() => {
    gsap.utils.toArray('[data-reveal]').forEach((el) => {
      gsap.from(el, {
        y: 36, opacity: 0, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      })
    })
    gsap.utils.toArray('[data-stagger]').forEach((parent) => {
      gsap.from(parent.children, {
        y: 40, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.09,
        scrollTrigger: { trigger: parent, start: 'top 85%', once: true },
      })
    })
    requestAnimationFrame(() => ScrollTrigger.refresh())
  }, deps)
}
