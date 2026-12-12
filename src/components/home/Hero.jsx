import { ArrowRight, Map } from 'lucide-react'
import Button from '../common/Button'
import SplitWords from '../animations/SplitWords'
import HeroVisual from './HeroVisual'
import { gsap } from '../../animations/gsap'
import { useGsapScope } from '../../animations/useGsapScope'

export default function Hero() {
  const ref = useGsapScope(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })
    tl.from('.hero-word', { yPercent: 115, duration: 1.1, stagger: 0.07 })
      .from('.hero-fade', { y: 24, opacity: 0, duration: 0.9, stagger: 0.12 }, '-=0.7')
      .from('.hero-visual', { scale: 0.88, opacity: 0, duration: 1.3 }, '-=1.2')
    gsap.to('.hero-grid', { yPercent: 18, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true } })
  })

  return (
    <section ref={ref} data-orb="#8b5cf6" className="relative isolate flex min-h-screen items-center overflow-hidden pt-28 pb-16">
      <div className="hero-grid grid-bg absolute inset-x-0 -top-20 -bottom-20 -z-10" aria-hidden="true" />
      <div className="container-x grid items-center gap-12 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <p className="hero-fade mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-card/60 px-4 py-1.5 text-xs text-muted backdrop-blur">
            <span className="size-1.5 rounded-full bg-accent2" aria-hidden="true" />Explore. Learn. Grow.
          </p>
          <h1 className="text-[2.75rem] leading-[1.02] font-semibold sm:text-6xl lg:text-7xl xl:text-[5.5rem]">
            <SplitWords text="Discover a New Way to Learn and Grow." gradientFrom={5} />
          </h1>
          <p className="hero-fade mt-7 max-w-xl text-lg leading-relaxed text-muted">
            Courses, guided learning paths and a dashboard that tracks every lesson, all in one calm, beautifully organised place.
          </p>
          <div className="hero-fade mt-9 flex flex-wrap gap-3">
            <Button to="/explore" size="lg" iconRight={ArrowRight}>Explore Learning</Button>
            <Button to="/paths" size="lg" variant="secondary" icon={Map}>View Learning Paths</Button>
          </div>
        </div>
        <HeroVisual />
      </div>
    </section>
  )
}
