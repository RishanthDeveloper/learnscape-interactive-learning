import { useLayoutEffect, useRef } from 'react'
import { gsap } from '../../animations/gsap'
import { useApp } from '../../context/AppContext'

// Counts up when scrolled into view. With reduced motion it simply shows the final value.
export default function CountUp({ to, decimals = 0, suffix = '' }) {
  const ref = useRef(null)
  const { reduceMotion } = useApp()
  const fmt = (n) => `${n.toLocaleString('en', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${suffix}`

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    if (reduceMotion) { el.textContent = fmt(to); return }
    const obj = { v: 0 }
    el.textContent = fmt(0)
    const ctx = gsap.context(() => {
      gsap.to(obj, {
        v: to, duration: 1.8, ease: 'power2.out',
        onUpdate: () => { el.textContent = fmt(obj.v) },
        scrollTrigger: { trigger: el, start: 'top 92%', once: true },
      })
    })
    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [to, reduceMotion, decimals, suffix])

  return <span ref={ref}>{fmt(to)}</span>
}
