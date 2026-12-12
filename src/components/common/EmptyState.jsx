export default function EmptyState({ icon: Icon, title, text, action }) {
  return (
    <div className="card flex flex-col items-center gap-3 px-6 py-14 text-center">
      {Icon && <span className="grid size-14 place-items-center rounded-2xl bg-accent/15 text-accent2"><Icon size={26} aria-hidden="true" /></span>}
      <h3 className="text-xl font-semibold">{title}</h3>
      {text && <p className="max-w-md text-muted">{text}</p>}
      {action}
    </div>
  )
}
