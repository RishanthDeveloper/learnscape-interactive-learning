import { useId } from 'react'

// Accessible labelled input / textarea / select with inline error text.
export default function Field({ label, error, as: Tag = 'input', hint, className = '', children, ...props }) {
  const id = useId()
  const describedBy = error ? `${id}-err` : hint ? `${id}-hint` : undefined
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label htmlFor={id} className="text-sm font-medium">{label}</label>
      <Tag
        id={id} aria-invalid={!!error} aria-describedby={describedBy}
        className={`w-full rounded-xl border bg-bg2 px-4 py-3 text-sm text-ink placeholder:text-muted/70 transition-colors focus:border-accent focus:outline-none ${error ? 'border-red-500/70' : 'border-line'}`}
        {...props}
      >
        {children}
      </Tag>
      {error ? <p id={`${id}-err`} role="alert" className="text-xs text-red-400">{error}</p>
        : hint ? <p id={`${id}-hint`} className="text-xs text-muted">{hint}</p> : null}
    </div>
  )
}
