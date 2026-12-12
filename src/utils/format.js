export const formatMinutes = (m) => {
  const mins = Math.max(0, Math.round(m))
  if (mins < 60) return `${mins}m`
  return `${Math.floor(mins / 60)}h ${String(mins % 60).padStart(2, '0')}m`
}
export const pct = (done, total) => (total ? Math.round((done / total) * 100) : 0)
export const initials = (name = '') =>
  name.trim().split(/\s+/).slice(0, 2).map((p) => p[0]?.toUpperCase() ?? '').join('') || '?'
