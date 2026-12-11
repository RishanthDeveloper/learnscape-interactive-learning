// Thin, safe wrapper around localStorage (handles private mode / quota errors).
const KEY = 'learnscape:v1'

export const loadState = () => {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export const saveState = (state) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
    return true
  } catch {
    return false
  }
}

export const clearState = () => {
  try {
    localStorage.removeItem(KEY)
  } catch { /* ignore */ }
}
