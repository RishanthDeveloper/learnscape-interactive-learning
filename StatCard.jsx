export default function StatCard({ icon: Icon, label, value, hint, tone = 'accent', children }) {
  const tones = { accent: 'bg-accent/15 text-accent2', green: 'bg-emerald-500/15 text-emerald-400', amber: 'bg-amber-500/15 text-amber-400', sky: 'bg-sky-500/15 text-sky-400' }
  return (
    <div className="card flex items-center gap-4 p-5">
      {children ?? <span className={`grid size-12 shrink-0 place-items-center rounded-2xl ${tones[tone]}`}><Icon size={22} aria-hidden="true" /></span>}
      <div className="min-w-0">
        <p className="text-sm text-muted">{label}</p>
        <p className="font-display text-2xl font-semibold">{value}</p>
        {hint && <p className="truncate text-xs text-muted">{hint}</p>}
      </div>
    </div>
  )
}
