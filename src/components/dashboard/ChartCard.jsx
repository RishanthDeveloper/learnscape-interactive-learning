export default function ChartCard({ title, subtitle, note, children, className = '' }) {
  return (
    <section className={`card flex flex-col p-5 md:p-6 ${className}`}>
      <h2 className="text-lg font-semibold">{title}</h2>
      {subtitle && <p className="text-sm text-muted">{subtitle}</p>}
      <div className="mt-5 min-h-0 flex-1">{children}</div>
      {note && <p className="mt-3 text-xs text-muted">{note}</p>}
    </section>
  )
}
