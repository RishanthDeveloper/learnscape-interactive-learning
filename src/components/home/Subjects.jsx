import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { CATEGORIES, CATEGORY_META, courses } from '../../data/courses'
import SectionHeading from '../common/SectionHeading'
import { gsap } from '../../animations/gsap'
import { useGsapScope } from '../../animations/useGsapScope'
import { getIcon } from '../../utils/icons'

const SPANS = ['md:col-span-2', '', '', 'md:col-span-2', 'md:col-span-2', '']

export default function Subjects() {
  const ref = useGsapScope(() => {
    gsap.from('.subject-card', { y: 60, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.1, scrollTrigger: { trigger: '.subject-grid', start: 'top 80%', once: true } })
  })
  return (
    <section ref={ref} data-orb="#a78bfa" aria-labelledby="subjects-h" className="relative py-24 md:py-32">
      <div className="container-x">
        <SectionHeading eyebrow="Explore subjects" title={<>Six subjects. <span className="text-gradient">Endless curiosity.</span></>} text="From writing your first loop to shaping a product strategy. Jump straight into a subject." as="h2" />
        <div className="subject-grid mt-14 grid gap-5 md:grid-cols-3">
          {CATEGORIES.map((cat, i) => {
            const I = getIcon(CATEGORY_META[cat].icon)
            const list = courses.filter((c) => c.category === cat)
            const hours = Math.round(list.reduce((s, c) => s + c.totalMinutes, 0) / 60)
            return (
              <motion.article key={cat} whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                className={`subject-card card group relative flex min-h-56 flex-col justify-between overflow-hidden p-7 transition-colors hover:border-accent/50 ${SPANS[i]}`}>
                <div className="pointer-events-none absolute -top-16 -right-16 size-48 rounded-full bg-accent/20 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" aria-hidden="true" />
                <div className="flex items-start justify-between">
                  <span className="grid size-14 place-items-center rounded-2xl bg-accent/15 text-accent2"><I size={26} aria-hidden="true" /></span>
                  <ArrowUpRight size={22} className="text-muted transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent2" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="mt-8 text-2xl font-semibold">
                    <Link to={`/explore?category=${cat}`} className="after:absolute after:inset-0 after:content-['']">{cat}</Link>
                  </h3>
                  <p className="mt-1 max-w-sm text-muted">{CATEGORY_META[cat].blurb}</p>
                  <p className="mt-4 text-sm text-accent2">{list.length} {list.length === 1 ? 'course' : 'courses'} · {hours}+ hours</p>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
