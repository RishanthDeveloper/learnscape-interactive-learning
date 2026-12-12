import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { Search, SearchX, X } from 'lucide-react'
import { CATEGORIES, DIFFICULTIES, courses } from '../data/courses'
import CourseCard from '../components/courses/CourseCard'
import FeaturedCard from '../components/courses/FeaturedCard'
import EmptyState from '../components/common/EmptyState'
import Button from '../components/common/Button'
import Toggle from '../components/common/Toggle'
import { useApp } from '../context/AppContext'
import { useDebounce } from '../hooks/useDebounce'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { usePageReveal } from '../animations/useGsapScope'
import { courseProgress } from '../utils/progress'

const SORTS = {
  recommended: { label: 'Recommended', fn: () => 0 },
  title: { label: 'Title A–Z', fn: (a, b) => a.title.localeCompare(b.title) },
  shortest: { label: 'Shortest first', fn: (a, b) => a.totalMinutes - b.totalMinutes },
  longest: { label: 'Longest first', fn: (a, b) => b.totalMinutes - a.totalMinutes },
  lessons: { label: 'Most lessons', fn: (a, b) => b.lessonCount - a.lessonCount },
  difficulty: { label: 'Difficulty', fn: (a, b) => DIFFICULTIES.indexOf(a.difficulty) - DIFFICULTIES.indexOf(b.difficulty) },
}

const chip = (on) => `rounded-full border px-4 py-2 text-sm transition-colors ${on ? 'border-accent bg-accent/20 text-accent2' : 'border-line text-muted hover:border-accent/50 hover:text-ink'}`

export default function Explore() {
  useDocumentTitle('Explore courses')
  const { completedSet, enrolledSet } = useApp()
  const [params, setParams] = useSearchParams()
  const category = params.get('category') ?? 'All'
  const difficulty = params.get('level') ?? 'All'
  const sort = SORTS[params.get('sort')] ? params.get('sort') : 'recommended'
  const [query, setQuery] = useState(params.get('q') ?? '')
  const [enrolledOnly, setEnrolledOnly] = useState(false)
  const debounced = useDebounce(query, 180)
  const ref = usePageReveal()

  const setParam = (key, value, fallback) => {
    const next = new URLSearchParams(params)
    if (!value || value === fallback) next.delete(key)
    else next.set(key, value)
    setParams(next, { replace: true })
  }

  useEffect(() => { setParam('q', debounced.trim(), '') /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, [debounced])

  const progressOf = (c) => (enrolledSet.has(c.id) ? courseProgress(c, completedSet).percent : null)

  const results = useMemo(() => {
    const q = debounced.trim().toLowerCase()
    return courses
      .filter((c) => category === 'All' || c.category === category)
      .filter((c) => difficulty === 'All' || c.difficulty === difficulty)
      .filter((c) => !enrolledOnly || enrolledSet.has(c.id))
      .filter((c) => !q || [c.title, c.description, c.instructor.name, c.category, ...c.skills].join(' ').toLowerCase().includes(q))
      .sort(SORTS[sort].fn)
  }, [debounced, category, difficulty, sort, enrolledOnly, enrolledSet])

  const filtering = category !== 'All' || difficulty !== 'All' || debounced.trim() || enrolledOnly
  const clear = () => { setQuery(''); setEnrolledOnly(false); setParams({}, { replace: true }) }
  const featured = courses.filter((c) => c.featured)

  return (
    <div ref={ref} className="pt-32 pb-24">
      <div className="container-x">
        <header className="max-w-3xl" data-reveal>
          <span className="eyebrow">Explore</span>
          <h1 className="mt-4 text-5xl leading-[1.02] font-semibold md:text-7xl">Find your next <span className="text-gradient">obsession</span>.</h1>
          <p className="mt-5 text-lg text-muted">{courses.length} sample courses across {CATEGORIES.length} subjects. Search, filter, then enrol to start tracking progress.</p>
        </header>

        {!filtering && (
          <section className="mt-14" aria-labelledby="featured-h">
            <h2 id="featured-h" className="mb-5 text-xl font-semibold">Featured courses</h2>
            <div className="grid gap-5 md:grid-cols-3" data-stagger>
              {featured.map((c) => <FeaturedCard key={c.id} course={c} progress={progressOf(c)} />)}
            </div>
          </section>
        )}

        <section className="mt-14" aria-labelledby="all-h">
          <h2 id="all-h" className="sr-only">All courses</h2>
          <div className="card sticky top-20 z-20 flex flex-col gap-5 p-4 backdrop-blur-xl md:p-5" style={{ background: 'color-mix(in srgb, var(--c-card) 88%, transparent)' }}>
            <div className="grid gap-3 md:grid-cols-[1fr_auto]">
              <div className="relative">
                <Search size={18} className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-muted" aria-hidden="true" />
                <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search courses, skills or instructors"
                  aria-label="Search courses" className="h-12 w-full rounded-full border border-line bg-bg2 pr-10 pl-11 text-sm placeholder:text-muted/70 focus:border-accent focus:outline-none" />
                {query && (
                  <button type="button" onClick={() => setQuery('')} aria-label="Clear search" className="absolute top-1/2 right-3 grid size-7 -translate-y-1/2 place-items-center rounded-full text-muted hover:bg-ink/10"><X size={16} /></button>
                )}
              </div>
              <label className="flex items-center gap-3 text-sm">
                <span className="text-muted">Sort</span>
                <select value={sort} onChange={(e) => setParam('sort', e.target.value, 'recommended')} className="h-12 rounded-full border border-line bg-bg2 px-4 text-sm focus:border-accent focus:outline-none">
                  {Object.entries(SORTS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
                </select>
              </label>
            </div>
            <div className="flex flex-col gap-4">
              <div className="scroll-x -mx-1 flex gap-2 overflow-x-auto px-1 pb-1" role="group" aria-label="Filter by category">
                {['All', ...CATEGORIES].map((c) => <button key={c} type="button" aria-pressed={category === c} onClick={() => setParam('category', c, 'All')} className={`${chip(category === c)} shrink-0`}>{c}</button>)}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by difficulty">
                  {['All', ...DIFFICULTIES].map((d) => <button key={d} type="button" aria-pressed={difficulty === d} onClick={() => setParam('level', d, 'All')} className={chip(difficulty === d)}>{d === 'All' ? 'Any level' : d}</button>)}
                </div>
                <div className="w-full sm:w-64"><Toggle label="My courses only" checked={enrolledOnly} onChange={setEnrolledOnly} /></div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between text-sm text-muted" aria-live="polite">
            <span>{results.length} {results.length === 1 ? 'course' : 'courses'}</span>
            {filtering && <button type="button" onClick={clear} className="font-medium text-accent2 hover:underline">Clear all filters</button>}
          </div>

          <motion.div layout className="mt-5 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {results.map((c) => <CourseCard key={c.id} course={c} progress={progressOf(c)} />)}
            </AnimatePresence>
          </motion.div>

          {results.length === 0 && (
            <EmptyState icon={SearchX} title="No courses match your filters"
              text="Try a different keyword, or clear the filters to see the full catalog."
              action={<Button variant="secondary" onClick={clear}>Clear filters</Button>} />
          )}
        </section>
      </div>
    </div>
  )
}
