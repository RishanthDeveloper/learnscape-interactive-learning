import { ArrowRight } from 'lucide-react'
import Button from '../common/Button'
import { useApp } from '../../context/AppContext'

export default function FinalCta() {
  const { openAuth, state } = useApp()
  return (
    <section data-orb="#8b5cf6" aria-labelledby="cta-h" className="relative px-5 pt-10 pb-28 md:pb-40">
      <div className="container-x">
        <div className="relative isolate overflow-hidden rounded-[2rem] border border-accent/30 px-6 py-20 text-center md:py-28" style={{ background: 'linear-gradient(135deg, color-mix(in srgb, #8b5cf6 28%, var(--c-card)), var(--c-card) 70%)' }}>
          <div className="grid-bg absolute inset-0 -z-10 opacity-60" aria-hidden="true" />
          <h2 id="cta-h" className="mx-auto max-w-3xl text-4xl leading-[1.02] font-semibold md:text-7xl">Your next chapter <span className="text-gradient">starts here.</span></h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted">Pick a course, set a daily goal and take the first lesson today.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Button to="/explore" size="lg" iconRight={ArrowRight}>Explore courses</Button>
            {!state.signedIn && <Button size="lg" variant="secondary" onClick={() => openAuth('signup')}>Create a profile</Button>}
          </div>
        </div>
      </div>
    </section>
  )
}
