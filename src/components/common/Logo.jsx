import { Link } from 'react-router-dom'

export default function Logo({ className = '' }) {
  return (
    <Link to="/" aria-label="LearnScape home" className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg width="32" height="32" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <linearGradient id="ls-logo" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#A78BFA" /><stop offset="1" stopColor="#8B5CF6" /></linearGradient>
        </defs>
        <circle cx="32" cy="32" r="13" fill="url(#ls-logo)" />
        <ellipse cx="32" cy="32" rx="26" ry="10" fill="none" stroke="#A78BFA" strokeWidth="3.5" transform="rotate(-25 32 32)" />
      </svg>
      <span className="font-display text-xl font-semibold tracking-tight">Learn<span className="text-accent2">Scape</span></span>
    </Link>
  )
}
