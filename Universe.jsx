import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { CATEGORIES, CATEGORY_META, courses } from '../../data/courses'
import { gsap } from '../../animations/gsap'
import { useGsapScope } from '../../animations/useGsapScope'
import { getIcon } from '../../utils/icons'

const COPY = 'LearnScape brings courses, learning paths and your own progress into a single place. Pick a subject, follow a roadmap, finish lessons and watch your universe grow.'

export default function Universe() {
  const [active, setActive] = useState('Programming')
  const ref = useGsapScope(() => {
    gsap.from('.uw', { opacity: 0.12, stagger: 0.05, ease: 'none', scrollTrigger: { trigger: '.universe-copy', start: 'top 80%', end: 'bottom 45%', scrub: true } })
    gsap.from('.universe-orbit', { scale: 0.85, opacity: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: '.universe-orbit', start: 'top 85%', once: true } })
  })

  const inCat = courses.filter((c) => c.category === active)
  const hours = Math.round(inCat.reduce((s, c) => s + c.totalMinutes, 0) / 60)
  const ActiveIcon = getIcon(CATEGORY_META[active].icon)

  return (
    <section ref={ref} data-orb="#6d28d9" aria-labelledby="universe-h" className="relative py-28 md:py-40">
      <div className="container-x grid items-center gap-16 lg:grid-cols-2">
        <div>
          <span className="eyebrow">The learning universe</span>
          <h2 id="universe-h" className="mt-4 text-4xl leading-[1.05] font-semibold md:text-6xl">A universe, not a course list.</h2>
          <p className="universe-copy mt-8 text-2xl leading-snug font-medium md:text-3xl">
            {COPY.split(' ').map((w, i) => <span key={i} className="uw inline-block">{w}&nbsp;</span>)}
          </p>
        </div>

        <div className="universe-orbit">
          <div className="relative mx-auto aspect-square w-full max-w-[28rem]">
            <div className="absolute inset-[10%] rounded-full border border-dashed border-accent/30" aria-hidden="true" />
            <div className="absolute inset-[30%] rounded-full border border-line" aria-hidden="true" />
            <div className="absolute inset-[34%] grid place-items-center rounded-full bg-gradient-to-br from-accent2 to-accent shadow-[0_0_60px_rgba(139,92,246,0.5)]" aria-hidden="true">
              <motion.span key={active} initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 300, damping: 18 }}>
                <ActiveIcon size={44} className="text-white" />
              </motion.span>
            </div>
            <div role="radiogroup" aria-label="Choose a subject">
              {CATEGORIES.map((cat, i) => {
                const I = getIcon(CATEGORY_META[cat].icon)
                const a = (i / CATEGORIES.length) * Math.PI * 2 - Math.PI / 2
                const on = cat === active
                return (
                  <span key={cat} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${50 + 40 * Math.cos(a)}%`, top: `${50 + 40 * Math.sin(a)}%` }}>
                    <motion.button type="button" role="radio" aria-checked={on} aria-label={cat} onClick={() => setActive(cat)} onMouseEnter={() => setActive(cat)} onFocus={() => setActive(cat)}
                      whileHover={{ scale: 1.12 }} animate={{ scale: on ? 1.18 : 1 }}
                      className={`grid size-14 place-items-center rounded-2xl border shadow-lg transition-colors sm:size-16 ${on ? 'border-accent bg-accent text-white' : 'border-line bg-card text-accent2'}`}>
                      <I size={24} aria-hidden="true" />
                    </motion.button>
                  </span>
                )
              })}
            </div>
          </div>
          <div className="card mx-auto mt-8 max-w-md p-6 text-center" aria-live="polite">
            <h3 className="text-2xl font-semibold">{active}</h3>
            <p className="mt-1 text-muted">{CATEGORY_META[active].blurb}</p>
            <p className="mt-3 text-sm text-accent2">{inCat.length} {inCat.length === 1 ? 'course' : 'courses'} · {hours}+ hours</p>
            <Link to={`/explore?category=${active}`} className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium hover:text-accent2">Browse {active}<ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </div>
    </section>
  )
}
