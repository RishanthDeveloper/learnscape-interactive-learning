import { useMemo, useRef, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Bookmark, BookmarkCheck, BookOpen, CheckCircle2, Circle, Clock, FileQuestion, Layers, NotebookPen, Trash2 } from 'lucide-react'
import { allLessons, findLesson, getCourse } from '../data/courses'
import CourseThumb from '../components/courses/CourseThumb'
import CurriculumPanel from '../components/courses/CurriculumPanel'
import Badge from '../components/common/Badge'
import Button from '../components/common/Button'
import EmptyState from '../components/common/EmptyState'
import ProgressRing from '../components/common/ProgressRing'
import ProgressBar from '../components/common/ProgressBar'
import { useApp } from '../context/AppContext'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { usePageReveal } from '../animations/useGsapScope'
import { getLenis } from '../animations/lenis'
import { courseProgress } from '../utils/progress'
import { initials } from '../utils/format'

export default function CourseDetails() {
  const { slug } = useParams()
  const course = getCourse(slug)
  useDocumentTitle(course ? course.title : 'Course not found')
  if (!course) {
    return (
      <div className="container-x pt-40 pb-24">
        <EmptyState icon={FileQuestion} title="Course not found" text="That course doesn't exist in the catalog."
          action={<Button to="/explore">Browse courses</Button>} />
      </div>
    )
  }
  return <CourseView key={course.id} course={course} />
}

const TABS = [['lesson', 'Lesson', BookOpen], ['overview', 'Overview', Layers], ['notes', 'Notes & bookmarks', NotebookPen]]

function CourseView({ course }) {
  const { state, actions, completedSet, bookmarkSet, enrolledSet, toast } = useApp()
  const [params] = useSearchParams()
  const lessons = useMemo(() => allLessons(course), [course])
  const enrolled = enrolledSet.has(course.id)
  const progress = courseProgress(course, completedSet)
  const ref = usePageReveal()
  const viewer = useRef(null)

  const initial = () => {
    const fromUrl = params.get('lesson')
    if (fromUrl && lessons.some((l) => l.id === fromUrl)) return fromUrl
    const last = state.lastLesson
    if (last?.courseId === course.id && lessons.some((l) => l.id === last.lessonId)) return last.lessonId
    return (lessons.find((l) => !completedSet.has(l.id)) ?? lessons[0]).id
  }
  const [activeId, setActiveId] = useState(initial)
  const [tab, setTab] = useState('lesson')

  const idx = lessons.findIndex((l) => l.id === activeId)
  const { lesson, module: mod } = findLesson(course, activeId)
  const modIndex = course.modules.findIndex((m) => m.id === mod.id)
  const complete = completedSet.has(lesson.id)
  const bookmarked = bookmarkSet.has(lesson.id)

  const select = (id) => {
    setActiveId(id)
    setTab('lesson')
    if (enrolledSet.has(course.id)) actions.setLast(course.id, id)
    if (window.matchMedia('(max-width: 1023px)').matches && viewer.current) {
      const lenis = getLenis()
      if (lenis) lenis.scrollTo(viewer.current, { offset: -90 })
      else viewer.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const enroll = () => { actions.enroll(course.id); toast(`Enrolled in ${course.title}.`, 'success') }
  const unenroll = () => { actions.unenroll(course.id); toast('Unenrolled. Your lesson progress is kept.') }
  const toggleComplete = () => {
    if (!enrolled) toast(`Enrolled in ${course.title}.`, 'success')
    actions.toggleLesson(course.id, lesson.id)
  }

  const courseNotes = lessons.filter((l) => state.notes[l.id])
  const courseBookmarks = lessons.filter((l) => bookmarkSet.has(l.id))
  const next = lessons.find((l) => !completedSet.has(l.id))

  return (
    <div ref={ref} className="pt-28 pb-24">
      <div className="container-x">
        <Link to="/explore" className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"><ArrowLeft size={16} aria-hidden="true" />All courses</Link>

        <header className="mt-6 grid items-stretch gap-8 lg:grid-cols-[1.2fr_1fr]" data-reveal>
          <div className="flex flex-col gap-5">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="accent">{course.category}</Badge>
              <Badge tone={course.difficulty === 'Beginner' ? 'success' : course.difficulty === 'Intermediate' ? 'warn' : 'accent'}>{course.difficulty}</Badge>
            </div>
            <h1 className="text-4xl leading-[1.05] font-semibold md:text-6xl">{course.title}</h1>
            <p className="max-w-2xl text-lg text-muted">{course.description}</p>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
              <li className="flex items-center gap-2"><Clock size={16} aria-hidden="true" />{course.duration}</li>
              <li className="flex items-center gap-2"><BookOpen size={16} aria-hidden="true" />{course.lessonCount} lessons</li>
              <li className="flex items-center gap-2"><Layers size={16} aria-hidden="true" />{course.modules.length} modules</li>
            </ul>
            <div className="mt-2 flex flex-wrap items-center gap-3">
              {enrolled ? (
                <>
                  <Button icon={ArrowRight} onClick={() => next && select(next.id)} disabled={!next}>{next ? (progress.done ? 'Continue learning' : 'Start learning') : 'Course completed'}</Button>
                  <Button variant="ghost" onClick={unenroll}>Unenroll</Button>
                </>
              ) : <Button size="lg" onClick={enroll}>Enrol for free</Button>}
            </div>
          </div>
          <div className="relative min-h-64 overflow-hidden rounded-[1.5rem] border border-line">
            <CourseThumb course={course} size="lg" className="absolute inset-0" />
            <div className="absolute right-4 bottom-4 left-4 flex items-center gap-4 rounded-2xl border border-white/20 bg-black/40 p-4 text-white backdrop-blur-md">
              <ProgressRing value={progress.percent} size={64} stroke={6}><span className="text-sm font-semibold">{progress.percent}%</span></ProgressRing>
              <div>
                <p className="text-sm font-medium">{enrolled ? 'Your progress' : 'Not enrolled yet'}</p>
                <p className="text-xs text-white/75">{progress.done} of {progress.total} lessons complete</p>
              </div>
            </div>
          </div>
        </header>

        <div className="mt-14 grid items-start gap-8 lg:grid-cols-[1fr_380px]">
          <section ref={viewer} aria-label="Course content" className="min-w-0">
            <div role="tablist" aria-label="Course sections" className="scroll-x mb-6 flex gap-2 overflow-x-auto">
              {TABS.map(([id, label, Icon]) => (
                <button key={id} role="tab" id={`tab-${id}`} aria-selected={tab === id} aria-controls={`panel-${id}`} onClick={() => setTab(id)}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors ${tab === id ? 'border-accent bg-accent/20 text-accent2' : 'border-line text-muted hover:text-ink'}`}>
                  <Icon size={16} aria-hidden="true" />{label}
                </button>
              ))}
            </div>

            {tab === 'lesson' && (
              <div role="tabpanel" id="panel-lesson" aria-labelledby="tab-lesson" className="card overflow-hidden">
                <div className="relative overflow-hidden p-6 md:p-8" style={{ background: `linear-gradient(135deg, ${course.thumb.from}33, transparent 70%)` }}>
                  <p className="text-sm text-accent2">Module {modIndex + 1} · {mod.title}</p>
                  <h2 className="mt-2 text-3xl font-semibold md:text-4xl">{lesson.title}</h2>
                  <p className="mt-2 flex items-center gap-4 text-sm text-muted">
                    <span>Lesson {idx + 1} of {lessons.length}</span><span className="inline-flex items-center gap-1.5"><Clock size={14} aria-hidden="true" />{lesson.minutes} min</span>
                  </p>
                </div>
                <div className="flex flex-col gap-6 p-6 md:p-8">
                  <div>
                    <h3 className="mb-2 text-sm font-semibold tracking-wide text-muted uppercase">About this module</h3>
                    <p className="text-lg leading-relaxed">{mod.blurb} In this lesson you'll focus on <strong className="font-semibold">{lesson.title.toLowerCase()}</strong>, building towards: <em>{course.outcomes[modIndex % course.outcomes.length].toLowerCase()}</em>.</p>
                  </div>
                  <div className="rounded-2xl border border-line bg-bg2 p-5">
                    <h3 className="mb-1 font-medium">Checkpoint</h3>
                    <p className="text-sm text-muted">Summarise "{lesson.title}" in one or two sentences in the notes box below. Writing it down is the quickest way to find gaps.</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <Button variant={complete ? 'secondary' : 'primary'} icon={complete ? CheckCircle2 : Circle} onClick={toggleComplete} aria-pressed={complete}>
                      {complete ? 'Completed' : 'Mark as complete'}
                    </Button>
                    <Button variant="secondary" icon={bookmarked ? BookmarkCheck : Bookmark} aria-pressed={bookmarked}
                      onClick={() => { actions.toggleBookmark(lesson.id); toast(bookmarked ? 'Bookmark removed.' : 'Lesson bookmarked.') }}>
                      {bookmarked ? 'Bookmarked' : 'Bookmark'}
                    </Button>
                  </div>

                  <div>
                    <label htmlFor="lesson-note" className="mb-2 flex items-center justify-between text-sm font-medium">
                      <span className="inline-flex items-center gap-2"><NotebookPen size={16} aria-hidden="true" />My notes</span>
                      <span className="text-xs font-normal text-muted">Saved in this browser</span>
                    </label>
                    <textarea id="lesson-note" rows={5} maxLength={1000} value={state.notes[lesson.id] ?? ''} onChange={(e) => actions.setNote(lesson.id, e.target.value)}
                      placeholder="Write your notes for this lesson…"
                      className="w-full rounded-xl border border-line bg-bg2 p-4 text-sm placeholder:text-muted/70 focus:border-accent focus:outline-none" />
                  </div>

                  <div className="flex items-center justify-between gap-3 border-t border-line pt-6">
                    <Button variant="secondary" icon={ArrowLeft} disabled={idx === 0} onClick={() => select(lessons[idx - 1].id)}>Previous</Button>
                    <Button iconRight={ArrowRight} disabled={idx === lessons.length - 1} onClick={() => select(lessons[idx + 1].id)}>Next lesson</Button>
                  </div>
                </div>
              </div>
            )}

            {tab === 'overview' && (
              <div role="tabpanel" id="panel-overview" aria-labelledby="tab-overview" className="flex flex-col gap-6">
                <div className="card p-6 md:p-8">
                  <h2 className="text-2xl font-semibold">What you'll learn</h2>
                  <ul className="mt-5 grid gap-3">
                    {course.outcomes.map((o) => <li key={o} className="flex gap-3"><CheckCircle2 size={20} className="mt-0.5 shrink-0 text-accent2" aria-hidden="true" /><span>{o}</span></li>)}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-2">{course.skills.map((s) => <Badge key={s} tone="neutral">{s}</Badge>)}</div>
                </div>
                <div className="card flex flex-col gap-4 p-6 sm:flex-row md:p-8">
                  <span className="grid size-16 shrink-0 place-items-center rounded-2xl text-xl font-semibold text-white" style={{ background: `linear-gradient(135deg, ${course.thumb.from}, ${course.thumb.to})` }} aria-hidden="true">{initials(course.instructor.name)}</span>
                  <div>
                    <p className="eyebrow">Instructor (sample)</p>
                    <h3 className="mt-1 text-xl font-semibold">{course.instructor.name}</h3>
                    <p className="text-sm text-accent2">{course.instructor.title}</p>
                    <p className="mt-3 text-muted">{course.instructor.bio}</p>
                  </div>
                </div>
              </div>
            )}

            {tab === 'notes' && (
              <div role="tabpanel" id="panel-notes" aria-labelledby="tab-notes" className="grid gap-6">
                <div className="card p-6">
                  <h2 className="mb-4 text-xl font-semibold">Bookmarks</h2>
                  {courseBookmarks.length ? (
                    <ul className="divide-y divide-line">
                      {courseBookmarks.map((l) => (
                        <li key={l.id} className="flex items-center justify-between gap-3 py-3">
                          <button type="button" className="min-w-0 truncate text-left hover:text-accent2" onClick={() => select(l.id)}>{l.title}</button>
                          <button type="button" aria-label={`Remove bookmark for ${l.title}`} onClick={() => actions.toggleBookmark(l.id)} className="grid size-8 place-items-center rounded-full text-muted hover:bg-ink/10"><Trash2 size={16} /></button>
                        </li>
                      ))}
                    </ul>
                  ) : <p className="text-muted">No bookmarks yet. Bookmark a lesson to find it quickly later.</p>}
                </div>
                <div className="card p-6">
                  <h2 className="mb-4 text-xl font-semibold">Notes</h2>
                  {courseNotes.length ? (
                    <ul className="grid gap-4">
                      {courseNotes.map((l) => (
                        <li key={l.id} className="rounded-xl border border-line bg-bg2 p-4">
                          <div className="mb-2 flex items-center justify-between gap-3">
                            <button type="button" className="truncate text-sm font-medium text-accent2 hover:underline" onClick={() => select(l.id)}>{l.title}</button>
                            <button type="button" aria-label={`Delete note for ${l.title}`} onClick={() => actions.setNote(l.id, '')} className="grid size-8 place-items-center rounded-full text-muted hover:bg-ink/10"><Trash2 size={16} /></button>
                          </div>
                          <p className="text-sm whitespace-pre-wrap text-muted">{state.notes[l.id]}</p>
                        </li>
                      ))}
                    </ul>
                  ) : <p className="text-muted">No notes yet. Open a lesson and write one in the notes box.</p>}
                </div>
              </div>
            )}
          </section>

          <aside aria-label="Curriculum" className="lg:sticky lg:top-24">
            <div className="mb-4 flex items-end justify-between">
              <h2 className="text-2xl font-semibold">Curriculum</h2>
              <span className="text-sm text-muted">{progress.done}/{progress.total} done</span>
            </div>
            <ProgressBar value={progress.percent} label="Course progress" className="mb-5" />
            <CurriculumPanel course={course} activeId={activeId} onSelect={select} />
          </aside>
        </div>
      </div>
    </div>
  )
}
