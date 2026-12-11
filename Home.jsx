import { createPortal } from 'react-dom'
import { useRef } from 'react'
import Hero from '../components/home/Hero'
import Universe from '../components/home/Universe'
import Subjects from '../components/home/Subjects'
import Journey from '../components/home/Journey'
import Stats from '../components/home/Stats'
import Testimonials from '../components/home/Testimonials'
import FinalCta from '../components/home/FinalCta'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { gsap, ScrollTrigger } from '../animations/gsap'
import { useGsapScope, usePageReveal } from '../animations/useGsapScope'

export default function Home() {
  useDocumentTitle('')
  const orb = useRef(null)
  const revealRef = usePageReveal()

  // Background transitions: a fixed glow shifts colour and position as each section [data-orb] takes over.
  // Created after the children's triggers so pin spacing is already accounted for.
  const orbScope = useGsapScope((root) => {
    gsap.set(orb.current, { xPercent: -50, x: 0 })
    root.querySelectorAll('[data-orb]').forEach((section, i) => {
      const color = section.dataset.orb
      const x = i % 2 === 0 ? '12vw' : '-12vw'
      const go = () => gsap.to(orb.current, { backgroundColor: color, x, duration: 1.4, ease: 'power2.out', overwrite: 'auto' })
      ScrollTrigger.create({ trigger: section, start: 'top 55%', end: 'bottom 45%', onEnter: go, onEnterBack: go })
    })
  })

  return (
    <div ref={(el) => { revealRef.current = el; orbScope.current = el }} className="relative">
      {createPortal(<div ref={orb} className="bg-orb pointer-events-none fixed top-[12%] left-1/2 -z-10 size-[70vmax] max-w-[900px] rounded-full blur-[140px]" style={{ background: '#8b5cf6' }} aria-hidden="true" />, document.body)}
      <Hero />
      <Universe />
      <Subjects />
      <Journey />
      <Stats />
      <Testimonials />
      <FinalCta />
    </div>
  )
}
