import { journeyMilestones } from '../../data/studentData'
import { gsap, ScrollTrigger } from '../../animations/gsap'
import { useGsapScope } from '../../animations/useGsapScope'
import { useApp } from '../../context/AppContext'
import { getIcon } from '../../utils/icons'

// Horizontal scroll storytelling: on md+ the section is pinned while vertical scroll drives the track sideways.
// On small screens (and with reduced motion) it falls back to a normal stacked / grid layout.
export default function Journey() {
  const { reduceMotion } = useApp()
  const ref = useGsapScope((root) => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 768px)', () => {
      const pin = root.querySelector('.journey-pin')
      const track = root.querySelector('.journey-track')
      const dist = () => Math.max(0, track.scrollWidth - root.clientWidth)
      const tween = gsap.to(track, {
        x: () => -dist(), ease: 'none',
        scrollTrigger: { trigger: pin, start: 'top top', end: () => `+=${dist()}`, pin: true, scrub: 1, anticipatePin: 1, invalidateOnRefresh: true },
      })
      gsap.fromTo('.journey-bar', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: pin, start: 'top top', end: () => `+=${dist()}`, scrub: true, invalidateOnRefresh: true } })
      root.querySelectorAll('.journey-card').forEach((card) => {
        ScrollTrigger.create({ trigger: card, containerAnimation: tween, start: 'left 70%', end: 'right 30%', toggleClass: { targets: card, className: 'is-active' } })
      })
    })
    mm.add('(max-width: 767px)', () => {
      root.querySelectorAll('.journey-card').forEach((card) => {
        gsap.from(card, { opacity: 0, y: 40, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: card, start: 'top 88%', once: true } })
      })
    })
    return () => mm.revert()
  })

  const trackCls = reduceMotion ? 'grid gap-5 sm:grid-cols-2 lg:grid-cols-5' : 'flex flex-col gap-5 md:w-max md:flex-row md:px-[max(2rem,5vw)]'

  return (
    <section ref={ref} data-orb="#4f46e5" aria-labelledby="journey-h" className="relative">
      <div className={`journey-pin flex flex-col justify-center gap-10 py-24 ${reduceMotion ? '' : 'md:h-screen md:overflow-hidden md:py-0'}`}>
        <div className="container-x w-full">
          <span className="eyebrow">Your learning journey</span>
          <h2 id="journey-h" className="mt-4 max-w-3xl text-4xl leading-[1.05] font-semibold md:text-6xl">Five steps from curious to confident.</h2>
          {!reduceMotion && (
            <div className="mt-8 hidden h-1 max-w-xs overflow-hidden rounded-full bg-ink/10 md:block" aria-hidden="true">
              <div className="journey-bar h-full origin-left rounded-full bg-gradient-to-r from-accent to-accent2" />
            </div>
          )}
        </div>
        <div className={reduceMotion ? 'container-x' : 'px-5 md:px-0'}>
          <ol className={`journey-track ${trackCls}`}>
            {journeyMilestones.map((m, i) => {
              const I = getIcon(m.icon)
              return (
                <li key={m.id} className="journey-card card relative flex min-h-72 flex-col justify-between p-7 md:w-[26rem] md:shrink-0">
                  <div className="flex items-center justify-between">
                    <span className="grid size-14 place-items-center rounded-2xl bg-accent/15 text-accent2"><I size={26} aria-hidden="true" /></span>
                    <span className="font-display text-6xl font-semibold text-ink/10" aria-hidden="true">0{i + 1}</span>
                  </div>
                  <div className="mt-10">
                    <h3 className="text-3xl font-semibold">{m.title}</h3>
                    <p className="mt-3 text-muted">{m.text}</p>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
