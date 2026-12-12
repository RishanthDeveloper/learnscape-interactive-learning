import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Compass, Eye, Mail, MapPin, Send, Target } from 'lucide-react'
import Field from '../components/common/Field'
import Button from '../components/common/Button'
import ThemePicker from '../components/common/ThemePicker'
import { useApp } from '../context/AppContext'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { usePageReveal } from '../animations/useGsapScope'
import { validate, validators } from '../utils/validators'

const pillars = [
  { icon: Target, title: 'Our mission', text: 'Make high-quality learning feel clear, structured and genuinely enjoyable, so anyone can build a skill one lesson at a time.' },
  { icon: Eye, title: 'Our vision', text: 'A learning universe where every subject has a visible path, every step is tracked, and progress is always yours to keep.' },
  { icon: Compass, title: 'How it works', text: 'Browse courses, follow learning paths, track lessons, take notes and hit daily goals. All of it runs in your browser with no account or server.' },
]

export default function About() {
  useDocumentTitle('About')
  const { actions, state, toast } = useApp()
  const ref = usePageReveal()
  const [values, setValues] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})

  const set = (k) => (e) => { setValues((v) => ({ ...v, [k]: e.target.value })); setErrors((er) => ({ ...er, [k]: '' })) }
  const submit = (e) => {
    e.preventDefault()
    const errs = validate(values, { name: validators.name, email: validators.email, subject: validators.subject, message: validators.message })
    setErrors(errs)
    if (Object.keys(errs).length) return
    actions.addMessage(values)
    setValues({ name: '', email: '', subject: '', message: '' })
    toast('Message saved locally. This demo has no server, so nothing was sent.', 'success')
  }

  return (
    <div ref={ref} className="pt-32 pb-24">
      <div className="container-x">
        <header className="max-w-4xl" data-reveal>
          <span className="eyebrow">About LearnScape</span>
          <h1 className="mt-4 text-5xl leading-[1.02] font-semibold md:text-7xl">Learning, laid out like a <span className="text-gradient">universe</span>.</h1>
          <p className="mt-6 max-w-2xl text-lg text-muted">LearnScape is a frontend-only learning platform concept. Every course, instructor and statistic is sample content, and everything you do is stored locally in your browser.</p>
        </header>

        <div className="mt-14 grid gap-5 md:grid-cols-3" data-stagger>
          {pillars.map(({ icon: I, title, text }) => (
            <article key={title} className="card p-6">
              <span className="mb-4 grid size-12 place-items-center rounded-2xl bg-accent/15 text-accent2"><I size={22} aria-hidden="true" /></span>
              <h2 className="mb-2 text-xl font-semibold">{title}</h2><p className="text-muted">{text}</p>
            </article>
          ))}
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          <div className="flex flex-col gap-6" data-reveal>
            <section className="card p-6 md:p-8" aria-labelledby="contact-info-h">
              <h2 id="contact-info-h" className="text-2xl font-semibold">Get in touch</h2>
              <ul className="mt-5 space-y-4 text-muted">
                <li className="flex items-center gap-3"><Mail size={18} className="text-accent2" aria-hidden="true" />hello@learnscape.example</li>
                <li className="flex items-center gap-3"><MapPin size={18} className="text-accent2" aria-hidden="true" />Remote-first · everywhere</li>
              </ul>
              <p className="mt-5 text-xs text-muted">Placeholder contact details for the demo.</p>
            </section>
            <section className="card p-6 md:p-8" aria-labelledby="about-theme-h">
              <h2 id="about-theme-h" className="mb-4 text-xl font-semibold">Theme</h2>
              <ThemePicker />
              <p className="mt-4 text-sm text-muted">More options live in <Link to="/settings" className="text-accent2 hover:underline">Settings</Link>.</p>
            </section>
          </div>

          <form onSubmit={submit} noValidate className="card flex flex-col gap-5 p-6 md:p-8" aria-labelledby="contact-h" data-reveal>
            <h2 id="contact-h" className="text-2xl font-semibold">Send a message</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Name" value={values.name} onChange={set('name')} error={errors.name} autoComplete="name" />
              <Field label="Email" type="email" value={values.email} onChange={set('email')} error={errors.email} autoComplete="email" />
            </div>
            <Field label="Subject" value={values.subject} onChange={set('subject')} error={errors.subject} />
            <Field as="textarea" rows={5} label="Message" value={values.message} onChange={set('message')} error={errors.message} hint={`${values.message.length}/600`} />
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Button type="submit" icon={Send}>Send message</Button>
              {state.messages.length > 0 && <span className="text-xs text-muted">{state.messages.length} saved locally</span>}
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
