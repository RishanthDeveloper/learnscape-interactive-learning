import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Lock, RotateCcw, Save } from 'lucide-react'
import { getCourse } from '../data/courses'
import { AVATARS, INTERESTS } from '../data/studentData'
import Avatar from '../components/common/Avatar'
import Badge from '../components/common/Badge'
import Button from '../components/common/Button'
import Field from '../components/common/Field'
import ProgressBar from '../components/common/ProgressBar'
import ThemePicker from '../components/common/ThemePicker'
import { useApp } from '../context/AppContext'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { usePageReveal } from '../animations/useGsapScope'
import { courseProgress } from '../utils/progress'
import { validate, validators } from '../utils/validators'
import { formatMinutes } from '../utils/format'
import { getIcon } from '../utils/icons'

export default function Profile() {
  useDocumentTitle('Profile')
  const { state, actions, completedSet, achievements, stats, toast } = useApp()
  const ref = usePageReveal()
  const [form, setForm] = useState(state.profile)
  const [errors, setErrors] = useState({})
  const dirty = JSON.stringify(form) !== JSON.stringify(state.profile)

  const set = (k) => (e) => { setForm((f) => ({ ...f, [k]: e.target.value })); setErrors((er) => ({ ...er, [k]: '' })) }
  const toggleInterest = (i) => setForm((f) => ({ ...f, interests: f.interests.includes(i) ? f.interests.filter((x) => x !== i) : [...f.interests, i] }))

  const save = (e) => {
    e.preventDefault()
    const errs = validate(form, { name: validators.name, email: validators.email, bio: validators.bio })
    setErrors(errs)
    if (Object.keys(errs).length) return toast('Please fix the highlighted fields.')
    actions.updateProfile({ ...form, name: form.name.trim(), email: form.email.trim(), bio: form.bio.trim() })
    toast('Profile saved.', 'success')
  }

  const enrolled = state.enrolled.map(getCourse).filter(Boolean).map((c) => ({ course: c, ...courseProgress(c, completedSet) }))
  const completed = enrolled.filter((e) => e.percent === 100)
  const totalMinutes = Object.values(state.studyLog).reduce((s, v) => s + v, 0)

  return (
    <div ref={ref} className="pt-32 pb-24">
      <div className="container-x">
        <header data-reveal className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
          <Avatar name={form.name} color={form.avatar} size={96} />
          <div>
            <span className="eyebrow">Profile</span>
            <h1 className="mt-2 text-4xl font-semibold md:text-5xl">{state.profile.name}</h1>
            <p className="mt-1 text-muted">{state.profile.email}{!state.signedIn && ' · local demo profile'}</p>
          </div>
        </header>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <form onSubmit={save} noValidate className="card flex flex-col gap-6 p-6 md:p-8" aria-labelledby="edit-h">
            <h2 id="edit-h" className="text-2xl font-semibold">Edit profile</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Name" value={form.name} onChange={set('name')} error={errors.name} autoComplete="name" />
              <Field label="Email" type="email" value={form.email} onChange={set('email')} error={errors.email} autoComplete="email" />
            </div>
            <Field as="textarea" rows={4} label="Biography" value={form.bio} onChange={set('bio')} error={errors.bio} hint={`${form.bio.length}/240`} />
            <fieldset>
              <legend className="mb-3 text-sm font-medium">Avatar colour</legend>
              <div className="flex gap-3">
                {Object.keys(AVATARS).map((k) => (
                  <button key={k} type="button" aria-label={`${k} avatar`} aria-pressed={form.avatar === k} onClick={() => setForm((f) => ({ ...f, avatar: k }))}
                    className={`rounded-full p-0.5 transition-all ${form.avatar === k ? 'ring-2 ring-accent2 ring-offset-2 ring-offset-card' : 'opacity-70 hover:opacity-100'}`}>
                    <Avatar name={form.name} color={k} size={40} />
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend className="mb-3 text-sm font-medium">Learning interests</legend>
              <div className="flex flex-wrap gap-2">
                {INTERESTS.map((i) => {
                  const on = form.interests.includes(i)
                  return <button key={i} type="button" aria-pressed={on} onClick={() => toggleInterest(i)}
                    className={`rounded-full border px-4 py-2 text-sm transition-colors ${on ? 'border-accent bg-accent/20 text-accent2' : 'border-line text-muted hover:border-accent/50'}`}>{i}</button>
                })}
              </div>
            </fieldset>
            <div className="flex flex-wrap gap-3">
              <Button type="submit" icon={Save} disabled={!dirty}>Save changes</Button>
              <Button variant="ghost" icon={RotateCcw} disabled={!dirty} onClick={() => { setForm(state.profile); setErrors({}) }}>Discard</Button>
            </div>
          </form>

          <div className="flex flex-col gap-6">
            <section className="card p-6" aria-labelledby="theme-h">
              <h2 id="theme-h" className="mb-4 text-lg font-semibold">Theme preference</h2>
              <ThemePicker />
            </section>
            <section className="card p-6" aria-labelledby="stats-h">
              <h2 id="stats-h" className="mb-4 text-lg font-semibold">Study statistics</h2>
              <dl className="grid grid-cols-2 gap-4">
                {[['Lessons done', stats.lessonsDone], ['Courses done', stats.coursesDone], ['Time logged', formatMinutes(totalMinutes)], ['Path lessons', stats.pathLessons], ['Bookmarks', stats.bookmarks], ['Notes', stats.notes]].map(([k, v]) => (
                  <div key={k} className="rounded-xl bg-bg2 p-4"><dt className="text-xs text-muted">{k}</dt><dd className="font-display text-2xl font-semibold">{v}</dd></div>
                ))}
              </dl>
              <p className="mt-3 text-xs text-muted">"Time logged" counts study time recorded by lesson completions in this browser.</p>
            </section>
          </div>
        </div>

        <section className="mt-12" aria-labelledby="enr-h">
          <h2 id="enr-h" className="mb-5 text-2xl font-semibold">Enrolled courses</h2>
          {enrolled.length ? (
            <div className="grid gap-4 md:grid-cols-2" data-stagger>
              {enrolled.map(({ course, percent, done, total }) => (
                <Link key={course.id} to={`/course/${course.slug}`} className="card block p-5 transition-colors hover:border-accent/50">
                  <div className="mb-3 flex items-center justify-between gap-3"><span className="font-medium">{course.title}</span><Badge tone={percent === 100 ? 'success' : 'accent'}>{percent === 100 ? 'Completed' : `${percent}%`}</Badge></div>
                  <ProgressBar value={percent} label={`${course.title} progress`} height="h-1.5" /><p className="mt-2 text-xs text-muted">{done}/{total} lessons</p>
                </Link>
              ))}
            </div>
          ) : <p className="text-muted">You haven't enrolled in any courses yet. <Link to="/explore" className="text-accent2 hover:underline">Explore courses</Link>.</p>}
          <h3 className="mt-8 mb-3 text-lg font-semibold">Completed courses</h3>
          {completed.length ? <ul className="flex flex-wrap gap-2">{completed.map((c) => <li key={c.course.id}><Badge tone="success">{c.course.title}</Badge></li>)}</ul> : <p className="text-sm text-muted">None yet. Finish every lesson in a course to see it here.</p>}
        </section>

        <section className="mt-12" aria-labelledby="badge-h">
          <h2 id="badge-h" className="mb-5 text-2xl font-semibold">Achievement badges</h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-stagger>
            {achievements.map((a) => { const I = getIcon(a.icon); return (
              <li key={a.id} className={`card flex items-center gap-4 p-4 ${a.earned ? '' : 'opacity-55'}`}>
                <span className={`grid size-12 shrink-0 place-items-center rounded-2xl ${a.earned ? 'bg-accent/20 text-accent2' : 'bg-ink/10 text-muted'}`}>{a.earned ? <I size={22} aria-hidden="true" /> : <Lock size={20} aria-hidden="true" />}</span>
                <span><span className="block font-medium">{a.title}</span><span className="text-sm text-muted">{a.text}</span><span className="sr-only">{a.earned ? 'Earned' : 'Locked'}</span></span>
              </li>) })}
          </ul>
        </section>
      </div>
    </div>
  )
}
