import { Monitor, Moon, Sun } from 'lucide-react'
import { useApp } from '../../context/AppContext'

const options = [['dark', 'Dark', Moon], ['light', 'Light', Sun], ['system', 'System', Monitor]]

export default function ThemePicker() {
  const { state, actions } = useApp()
  return (
    <div role="radiogroup" aria-label="Theme" className="grid grid-cols-3 gap-3">
      {options.map(([value, label, Icon]) => {
        const on = state.settings.theme === value
        return (
          <button key={value} type="button" role="radio" aria-checked={on} onClick={() => actions.setSettings({ theme: value })}
            className={`flex flex-col items-center gap-2 rounded-2xl border p-4 text-sm transition-colors ${on ? 'border-accent bg-accent/15 text-ink' : 'border-line text-muted hover:border-accent/50'}`}>
            <Icon size={22} className={on ? 'text-accent2' : ''} aria-hidden="true" />{label}
          </button>
        )
      })}
    </div>
  )
}
