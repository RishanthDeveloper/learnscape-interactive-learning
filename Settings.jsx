import { useState } from 'react'
import { Download, Trash2 } from 'lucide-react'
import ThemePicker from '../components/common/ThemePicker'
import Toggle from '../components/common/Toggle'
import Button from '../components/common/Button'
import Modal from '../components/common/Modal'
import { useApp } from '../context/AppContext'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { usePageReveal } from '../animations/useGsapScope'
import { formatMinutes } from '../utils/format'

const MOTION = [['system', 'System default', 'Follow your device setting.'], ['on', 'Reduce motion', 'Minimal animation and no smooth scrolling.'], ['off', 'Full motion', 'Always play animations.']]

function Panel({ id, title, text, children }) {
  return (
    <section className="card p-6 md:p-8" aria-labelledby={id}>
      <h2 id={id} className="text-xl font-semibold">{title}</h2>
      {text && <p className="mt-1 mb-5 text-sm text-muted">{text}</p>}
      {children}
    </section>
  )
}

export default function Settings() {
  useDocumentTitle('Settings')
  const { state, actions, toast } = useApp()
  const ref = usePageReveal()
  const [confirm, setConfirm] = useState(false)
  const s = state.settings

  const exportData = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url; a.download = 'learnscape-data.json'; a.click()
    URL.revokeObjectURL(url)
    toast('Data exported.', 'success')
  }

  return (
    <div ref={ref} className="pt-32 pb-24">
      <div className="container-x max-w-4xl">
        <header data-reveal>
          <span className="eyebrow">Settings</span>
          <h1 className="mt-3 text-5xl font-semibold md:text-6xl">Make it yours.</h1>
          <p className="mt-4 text-lg text-muted">Every setting is saved in this browser and applies instantly.</p>
        </header>

        <div className="mt-12 flex flex-col gap-6" data-stagger>
          <Panel id="appearance" title="Appearance" text="Choose how LearnScape looks."><ThemePicker /></Panel>

          <Panel id="motion" title="Motion" text="Controls animations and smooth scrolling.">
            <div role="radiogroup" aria-label="Motion preference" className="grid gap-3 sm:grid-cols-3">
              {MOTION.map(([v, label, d]) => (
                <button key={v} type="button" role="radio" aria-checked={s.motion === v} onClick={() => actions.setSettings({ motion: v })}
                  className={`rounded-2xl border p-4 text-left transition-colors ${s.motion === v ? 'border-accent bg-accent/15' : 'border-line hover:border-accent/50'}`}>
                  <span className="block text-sm font-medium">{label}</span><span className="text-xs text-muted">{d}</span>
                </button>
              ))}
            </div>
          </Panel>

          <Panel id="goal" title="Daily study goal" text="Used by your dashboard rings and charts.">
            <div className="flex items-center gap-5">
              <input type="range" min={10} max={180} step={5} value={s.dailyMinutes} onChange={(e) => actions.setSettings({ dailyMinutes: Number(e.target.value) })}
                aria-label="Daily study goal in minutes" aria-valuetext={formatMinutes(s.dailyMinutes)} className="h-2 flex-1 cursor-pointer accent-[#8b5cf6]" />
              <output className="w-20 text-right font-display text-2xl font-semibold">{formatMinutes(s.dailyMinutes)}</output>
            </div>
          </Panel>

          <Panel id="notif" title="Notifications" text="In-app notices only. Nothing is sent outside your browser.">
            <div className="divide-y divide-line">
              <Toggle label="Study reminder" description="Show a reminder when you open the app and haven't hit today's goal." checked={s.notifications.reminders} onChange={(v) => actions.setNotifications({ reminders: v })} />
              <Toggle label="Achievement alerts" description="Pop up a notice when you unlock a badge." checked={s.notifications.achievements} onChange={(v) => actions.setNotifications({ achievements: v })} />
              <Toggle label="Weekly summary" description="Show a weekly study summary on your dashboard." checked={s.notifications.weekly} onChange={(v) => actions.setNotifications({ weekly: v })} />
            </div>
          </Panel>

          <Panel id="data" title="Your data" text="Everything lives in this browser's local storage. Export it or start over.">
            <div className="flex flex-wrap gap-3">
              <Button variant="secondary" icon={Download} onClick={exportData}>Export as JSON</Button>
              <Button variant="danger" icon={Trash2} onClick={() => setConfirm(true)}>Reset all data</Button>
            </div>
          </Panel>
        </div>
      </div>

      <Modal open={confirm} onClose={() => setConfirm(false)} title="Reset all data?" labelledBy="reset-title">
        <p className="mt-3 text-muted">This clears your progress, notes, bookmarks, goals, profile and settings, and restores the demo defaults. It can't be undone.</p>
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="ghost" onClick={() => setConfirm(false)}>Cancel</Button>
          <Button variant="danger" onClick={() => { actions.resetAll(); setConfirm(false); toast('All data reset to defaults.') }}>Yes, reset</Button>
        </div>
      </Modal>
    </div>
  )
}
