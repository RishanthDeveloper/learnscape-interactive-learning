import { AVATARS } from '../../data/studentData'
import { initials } from '../../utils/format'

export default function Avatar({ name, color = 'violet', size = 40, className = '' }) {
  const [a, b] = AVATARS[color] ?? AVATARS.violet
  return (
    <span
      aria-hidden="true"
      className={`inline-grid shrink-0 place-items-center rounded-full font-display font-semibold text-white ${className}`}
      style={{ width: size, height: size, fontSize: size * 0.38, background: `linear-gradient(135deg, ${a}, ${b})` }}
    >
      {initials(name)}
    </span>
  )
}
