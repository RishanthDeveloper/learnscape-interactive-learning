import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Modal from '../common/Modal'
import Field from '../common/Field'
import Button from '../common/Button'
import { useApp } from '../../context/AppContext'
import { validate, validators } from '../../utils/validators'
import { INTERESTS } from '../../data/studentData'

// Demo-only sign-in: it just stores a display name and email in this browser. No password, no server.
export default function AuthModal() {
  const { authMode, closeAuth, openAuth, actions, state, toast } = useApp()
  const navigate = useNavigate()
  const [values, setValues] = useState({ name: '', email: '' })
  const [interests, setInterests] = useState([])
  const [errors, setErrors] = useState({})
  const signup = authMode === 'signup'

  useEffect(() => {
    if (authMode) {
      setValues({ name: state.signedIn ? state.profile.name : '', email: state.signedIn ? state.profile.email : '' })
      setErrors({})
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authMode])

  const set = (k) => (e) => {
    setValues((v) => ({ ...v, [k]: e.target.value }))
    if (errors[k]) setErrors((er) => ({ ...er, [k]: '' }))
  }

  const submit = (e) => {
    e.preventDefault()
    const errs = validate(values, { name: validators.name, email: validators.email })
    setErrors(errs)
    if (Object.keys(errs).length) return
    actions.signIn(values.name.trim(), values.email.trim(), signup && interests.length ? interests : undefined)
    toast(signup ? `Welcome to LearnScape, ${values.name.trim().split(' ')[0]}!` : `Welcome back, ${values.name.trim().split(' ')[0]}.`, 'success')
    closeAuth()
    if (signup) navigate('/dashboard')
  }

  return (
    <Modal open={!!authMode} onClose={closeAuth} title={signup ? 'Create your learner profile' : 'Sign in'} labelledBy="auth-title">
      <p className="mt-2 text-sm text-muted">
        This is a local demo profile. Your details are saved only in this browser. There is no password and no server, so it is not secure authentication.
      </p>
      <form onSubmit={submit} noValidate className="mt-6 flex flex-col gap-4">
        <Field label="Display name" name="name" autoComplete="name" value={values.name} onChange={set('name')} error={errors.name} placeholder="Alex Morgan" />
        <Field label="Email" name="email" type="email" autoComplete="email" value={values.email} onChange={set('email')} error={errors.email} placeholder="you@example.com" />
        {signup && (
          <fieldset>
            <legend className="mb-2 text-sm font-medium">What do you want to learn? <span className="text-muted">(optional)</span></legend>
            <div className="flex flex-wrap gap-2">
              {INTERESTS.map((i) => {
                const on = interests.includes(i)
                return (
                  <button key={i} type="button" aria-pressed={on}
                    onClick={() => setInterests((l) => (on ? l.filter((x) => x !== i) : [...l, i]))}
                    className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${on ? 'border-accent bg-accent/20 text-accent2' : 'border-line text-muted hover:border-accent/50'}`}>
                    {i}
                  </button>
                )
              })}
            </div>
          </fieldset>
        )}
        <Button type="submit" size="lg" className="mt-2">{signup ? 'Get started' : 'Sign in'}</Button>
      </form>
      <p className="mt-5 text-center text-sm text-muted">
        {signup ? 'Already have a profile?' : 'New here?'}{' '}
        <button type="button" className="font-medium text-accent2 hover:underline" onClick={() => openAuth(signup ? 'signin' : 'signup')}>
          {signup ? 'Sign in' : 'Get started'}
        </button>
      </p>
    </Modal>
  )
}
