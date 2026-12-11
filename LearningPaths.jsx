import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowRight, Check, Columns3, ListTree, Lock, RotateCcw, Trophy } from 'lucide-react'
import { getPath, learningPaths } from '../data/learningPaths'
import { getCourse } from '../data/courses'
import PathStage from '../components/courses/PathStage'
import Button from '../components/common/Button'
import ProgressRing from '../components/common/ProgressRing'
import { useApp } from '../context/AppContext'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { gsap } from '../animations/gsap'
import { useGsapScope } from '../animations/useGsapScope'
import { getLenis } from '../animations/lenis'
import { getIcon } from '../utils/icons'

const statusOf = (stage, doneSet, nextId) => {
  if (stage.lessons.every((l) => doneSet.has(l.id))) return 'completed'
  if (stage.lessons.some((l) => l.id === nextId)) return 'current'
  return 'locked'
}

function Node({ status, n }) {
  const base = 'relative z-10 grid size-10 shrink-0 place-items-center rounded-full border-2 text-sm font-semibold'
  if (status === 'completed') return <span className={`${base} border-emerald-500 bg-emerald-500 text-white`}><Check size={18} aria-label="Completed" /></span>
  if (status === 'current') return (
    <span className={`${base} border-accent bg-bg text-accent2`}>
      <span className="absolute inset-0 animate-ping rounded-full bg-accent/30 [animation-duration:2.4s]" aria-hidden="true" />{n}
    </span>
  )
  return <span className={`${base} border-line bg-bg text-muted`}><Lock size={15} aria-label="Locked" /></span>
}

export default function LearningPaths() {
  useDocumentTitle('Learning paths')
  const { state, actions, toast } = useApp()
  const [params, setParams] = useSearchParams()
  const pathId = getPath(params.get('path')) ? params.get('path') : learningPaths[0].id
  const [layout, setLayout] = useState('vertical')
  const path = getPath(pathId)

  const doneSet = useMemo(() => new Set(state.pathDone), [state.pathDone])
  const nextId = path.lessonIds.find((id) => !doneSet.has(id)) ?? null
  const done = path.lessonIds.filter((id) => doneSet.has(id)).length
  const percent = Math.round((done / path.lessonIds.length) * 100)
  const finished = nextId === null
  const lastDoneId = useMemo(() => {
    let last = null
    for (const id of path.lessonIds) { if (doneSet.has(id)) last = id; else break }
    return last
  }, [path, doneSet])

  const currentStage = path.stages.find((s) => s.lessons.some((l) => l.id === nextId)) ?? path.stages[path.stages.length - 1]
  const [expanded, setExpanded] = useState(() => new Set([currentStage.id]))
  useEffect(() => { setExpanded(new Set([currentStage.id])) /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, [pathId])

  const toggle = (id) => setExpanded((s) => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n })

  const complete = (lessonId) => {
    const stageIdx = path.stages.findIndex((s) => s.lessons.some((l) => l.id === lessonId))
    const stage = path.stages[stageIdx]
    actions.pathComplete(lessonId)
    const isLastInStage = stage.lessons.every((l) => l.id === lessonId || doneSet.has(l.id))
    if (isLastInStage) {
      const nextStage = path.stages[stageIdx + 1]
      toast(nextStage ? `Stage complete: ${stage.title}. "${nextStage.title}" is unlocked.` : `Path complete! You finished ${path.title}.`, 'success')
      if (nextStage) setExpanded((s) => new Set([...s, nextStage.id]))
    }
  }

  const goCurrent = () => {
    setExpanded((s) => new Set([...s, currentStage.id]))
    setTimeout(() => {
      const el = document.getElementById(`stage-${currentStage.id}`)
      if (!el) return
      const lenis = getLenis()
      if (lenis) lenis.scrollTo(el, { offset: -110 })
      else el.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }, 60)
  }

  // Timeline entrance: the vertical rail draws as you scroll, and stages rise in.
  const ref = useGsapScope((root) => {
    if (root.querySelector('.tl-wrap')) {
      gsap.from('.tl-rail', { scaleY: 0, transformOrigin: 'top', ease: 'none', scrollTrigger: { trigger: '.tl-wrap', start: 'top 70%', end: 'bottom 70%', scrub: 0.6 } })
      gsap.utils.toArray('.tl-item').forEach((el) => {
        gsap.from(el, { opacity: 0, y: 40, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } })
      })
    }
    if (root.querySelector('.hl-item')) gsap.from('.hl-item', { opacity: 0, x: 50, duration: 0.8, ease: 'power3.out', stagger: 0.12 })
    gsap.from('.path-head', { opacity: 0, y: 30, duration: 0.9, ease: 'power3.out' })
  }, [pathId, layout])

  const Icon = getIcon(path.icon)
  const stageProps = (stage, i) => ({
    stage, index: i, status: statusOf(stage, doneSet, nextId), expanded: expanded.has(stage.id), onToggle: () => toggle(stage.id),
    doneSet, nextId, lastDoneId, onComplete: complete, onUndo: actions.pathUndo,
  })

  return (
    <div ref={ref} className="pt-32 pb-24">
      <div className="container-x">
        <header className="path-head max-w-3xl">
          <span className="eyebrow">Learning paths</span>
          <h1 className="mt-4 text-5xl leading-[1.02] font-semibold md:text-7xl">A clear road from <span className="text-gradient">zero to advanced</span>.</h1>
          <p className="mt-5 text-lg text-muted">Pick a path, then work through each stage in order. Later stages unlock as you complete lessons. Your progress is saved in this browser.</p>
        </header>

        <div role="tablist" aria-label="Choose a learning path" className="scroll-x mt-12 flex gap-3 overflow-x-auto pb-2">
          {learningPaths.map((p) => {
            const I = getIcon(p.icon)
            const on = p.id === pathId
            const d = p.lessonIds.filter((id) => doneSet.has(id)).length
            return (
              <button key={p.id} role="tab" aria-selected={on} onClick={() => setParams({ path: p.id }, { replace: true })}
                className={`relative flex shrink-0 items-center gap-3 rounded-2xl border px-5 py-3 text-left transition-colors ${on ? 'border-accent/60 bg-accent/15' : 'border-line hover:border-accent/40'}`}>
                <I size={20} className={on ? 'text-accent2' : 'text-muted'} aria-hidden="true" />
                <span>
                  <span className="block text-sm font-medium">{p.title}</span>
                  <span className="text-xs text-muted">{d}/{p.lessonIds.length} lessons</span>
                </span>
              </button>
            )
          })}
        </div>

        <section aria-labelledby="path-title" className="card mt-6 grid items-center gap-8 p-6 md:grid-cols-[auto_1fr_auto] md:p-8">
          <ProgressRing value={percent} size={112} stroke={9} label={`${percent}% of ${path.title} complete`}>
            <span className="font-display text-2xl font-semibold">{percent}%</span>
          </ProgressRing>
          <div>
            <div className="flex items-center gap-2 text-accent2"><Icon size={18} aria-hidden="true" /><span className="text-sm font-medium">{path.stages.length} stages · {path.lessonIds.length} lessons</span></div>
            <h2 id="path-title" className="mt-1 text-3xl font-semibold">{path.title}</h2>
            <p className="mt-2 text-muted">{path.tagline} {path.description}</p>
          </div>
          <div className="flex flex-col gap-2 md:items-end">
            {finished ? (
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-4 py-2 text-sm font-medium text-emerald-400"><Trophy size={16} aria-hidden="true" />Path complete</span>
            ) : (
              <Button icon={ArrowRight} onClick={goCurrent}>{done === 0 ? 'Start path' : 'Continue learning'}</Button>
            )}
            {done > 0 && <Button variant="ghost" size="sm" icon={RotateCcw} onClick={() => { actions.pathReset(path.lessonIds); toast('Path progress reset.') }}>Reset progress</Button>}
          </div>
        </section>

        <div className="mt-10 mb-6 flex items-center justify-between gap-4">
          <h2 className="text-2xl font-semibold">Roadmap</h2>
          <div className="inline-flex rounded-full border border-line p-1" role="group" aria-label="Timeline layout">
            {[['vertical', 'Vertical', ListTree], ['horizontal', 'Horizontal', Columns3]].map(([k, label, I]) => (
              <button key={k} type="button" aria-pressed={layout === k} onClick={() => setLayout(k)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm transition-colors ${layout === k ? 'bg-accent text-white' : 'text-muted hover:text-ink'}`}>
                <I size={16} aria-hidden="true" />{label}
              </button>
            ))}
          </div>
        </div>

        {layout === 'vertical' ? (
          <ol key={`v-${pathId}`} className="tl-wrap relative">
            <span className="absolute top-5 bottom-5 left-5 w-px bg-line" aria-hidden="true" />
            <span className="tl-rail absolute top-5 bottom-5 left-5 w-px bg-gradient-to-b from-accent to-accent2" aria-hidden="true" />
            {path.stages.map((s, i) => {
              const props = stageProps(s, i)
              return (
                <li key={s.id} className="tl-item relative pb-8 pl-16 last:pb-0">
                  <span className="absolute top-5 left-0"><Node status={props.status} n={i + 1} /></span>
                  <PathStage {...props} />
                </li>
              )
            })}
          </ol>
        ) : (
          <ol key={`h-${pathId}`} className="scroll-x -mx-5 flex gap-0 overflow-x-auto px-5 pb-6 md:-mx-8 md:px-8">
            {path.stages.map((s, i) => {
              const props = stageProps(s, i)
              return (
                <li key={s.id} className="hl-item w-[min(22rem,85vw)] shrink-0 pr-6">
                  <div className="mb-4 flex items-center">
                    <Node status={props.status} n={i + 1} />
                    {i < path.stages.length - 1 && <span className="ml-2 h-px flex-1 bg-line" aria-hidden="true" />}
                  </div>
                  <PathStage {...props} />
                </li>
              )
            })}
          </ol>
        )}

        <section className="mt-16" aria-labelledby="related-h">
          <h2 id="related-h" className="mb-4 text-xl font-semibold">Go deeper with related courses</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {path.courseIds.map((id) => {
              const c = getCourse(id)
              return c && (
                <motion.div key={id} whileHover={{ y: -4 }}>
                  <Link to={`/course/${c.slug}`} className="card flex items-center justify-between gap-4 p-5 transition-colors hover:border-accent/50">
                    <span><span className="block font-medium">{c.title}</span><span className="text-sm text-muted">{c.duration} · {c.difficulty}</span></span>
                    <ArrowRight size={18} className="text-accent2" aria-hidden="true" />
                  </Link>
                </motion.div>
              )
            })}
          </div>
        </section>
      </div>
    </div>
  )
}
