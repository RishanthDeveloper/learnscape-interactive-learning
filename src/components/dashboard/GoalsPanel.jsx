import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { Check, Plus, Trash2 } from 'lucide-react'
import ProgressRing from '../common/ProgressRing'
import { useApp } from '../../context/AppContext'
import { formatMinutes } from '../../utils/format'

export default function GoalsPanel() {
  const { state, actions, todayMinutes } = useApp()
  const [text, setText] = useState('')
  const [error, setError] = useState('')
  const goal = state.settings.dailyMinutes
  const pct = Math.min(100, Math.round((todayMinutes / goal) * 100))
  const done = state.goals.filter((g) => g.done).length

  const add = (e) => {
    e.preventDefault()
    const t = text.trim()
    if (!t) return setError('Enter a goal first.')
    if (t.length > 60) return setError('Keep goals under 60 characters.')
    actions.addGoal(t); setText(''); setError('')
  }

  return (
    <section className="card p-5 md:p-6" aria-labelledby="goals-h">
      <div className="flex items-center gap-5">
        <ProgressRing value={pct} size={88} stroke={8} label={`${pct}% of daily study goal`}>
          <span className="font-display text-lg font-semibold">{pct}%</span>
        </ProgressRing>
        <div>
          <h2 id="goals-h" className="text-lg font-semibold">Today's goals</h2>
          <p className="text-sm text-muted">{formatMinutes(todayMinutes)} of {formatMinutes(goal)} studied</p>
          <Link to="/settings" className="text-xs text-accent2 hover:underline">Change daily target</Link>
        </div>
      </div>

      <ul className="mt-5 flex flex-col gap-1">
        <AnimatePresence initial={false}>
          {state.goals.map((g) => (
            <motion.li key={g.id} layout initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="flex items-center gap-3 overflow-hidden rounded-xl px-1 py-1.5">
              <button type="button" role="checkbox" aria-checked={g.done} aria-label={`Mark "${g.text}" ${g.done ? 'not done' : 'done'}`} onClick={() => actions.toggleGoal(g.id)}
                className={`grid size-6 shrink-0 place-items-center rounded-full border transition-colors ${g.done ? 'border-accent bg-accent text-white' : 'border-line hover:border-accent'}`}>
                {g.done && <Check size={14} aria-hidden="true" />}
              </button>
              <span className={`flex-1 text-sm ${g.done ? 'text-muted line-through' : ''}`}>{g.text}</span>
              <button type="button" aria-label={`Remove goal "${g.text}"`} onClick={() => actions.removeGoal(g.id)} className="grid size-8 place-items-center rounded-full text-muted hover:bg-ink/10 hover:text-ink"><Trash2 size={15} /></button>
            </motion.li>
          ))}
        </AnimatePresence>
        {state.goals.length === 0 && <li className="py-3 text-sm text-muted">No goals yet. Add one below.</li>}
      </ul>
      <p className="mt-2 text-xs text-muted">{done}/{state.goals.length} done · resets every day</p>

      <form onSubmit={add} noValidate className="mt-4">
        <div className="flex gap-2">
          <input value={text} onChange={(e) => { setText(e.target.value); setError('') }} aria-label="New daily goal" aria-invalid={!!error} placeholder="Add a goal…"
            className="h-11 min-w-0 flex-1 rounded-full border border-line bg-bg2 px-4 text-sm placeholder:text-muted/70 focus:border-accent focus:outline-none" />
          <button type="submit" aria-label="Add goal" className="grid size-11 shrink-0 place-items-center rounded-full bg-accent text-white hover:bg-[#7c3aed]"><Plus size={18} /></button>
        </div>
        {error && <p role="alert" className="mt-1.5 pl-4 text-xs text-red-400">{error}</p>}
      </form>
    </section>
  )
}
