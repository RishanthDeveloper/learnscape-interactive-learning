import { getIcon } from '../../utils/icons'

// Generated, dependency-free thumbnail: no image files to load, so nothing can break.
export default function CourseThumb({ course, className = '', size = 'md' }) {
  const Icon = getIcon(course.thumb.icon)
  const { from, to } = course.thumb
  const big = size === 'lg'
  return (
    <div
      className={`isolate overflow-hidden ${/\b(absolute|fixed)\b/.test(className) ? '' : 'relative'} ${className}`}
      style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
      role="img" aria-label={`${course.title} thumbnail`}
    >
      <div className="absolute -top-1/3 -right-1/4 size-3/4 rounded-full bg-white/20 blur-2xl" aria-hidden="true" />
      <div className="absolute inset-0 opacity-25" aria-hidden="true"
        style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)', backgroundSize: '18px 18px' }} />
      <Icon aria-hidden="true" strokeWidth={1.2} className="absolute -right-4 -bottom-6 text-white/25" size={big ? 220 : 120} />
      <span className={`absolute top-4 left-4 grid place-items-center rounded-2xl border border-white/30 bg-white/20 text-white backdrop-blur ${big ? 'size-14' : 'size-11'}`}>
        <Icon size={big ? 28 : 22} aria-hidden="true" />
      </span>
    </div>
  )
}
