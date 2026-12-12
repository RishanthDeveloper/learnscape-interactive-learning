const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export const validators = {
  name: (v) => {
    const t = v.trim()
    if (!t) return 'Name is required.'
    if (t.length < 2) return 'Name must be at least 2 characters.'
    if (t.length > 40) return 'Name must be 40 characters or fewer.'
    return ''
  },
  email: (v) => {
    const t = v.trim()
    if (!t) return 'Email is required.'
    if (!EMAIL.test(t)) return 'Enter a valid email address.'
    return ''
  },
  bio: (v) => (v.length > 240 ? 'Biography must be 240 characters or fewer.' : ''),
  message: (v) => {
    const t = v.trim()
    if (!t) return 'Message is required.'
    if (t.length < 10) return 'Message must be at least 10 characters.'
    if (t.length > 600) return 'Message must be 600 characters or fewer.'
    return ''
  },
  subject: (v) => (v.trim().length < 3 ? 'Subject must be at least 3 characters.' : ''),
}

// Runs a map of validators over values; returns an errors object (empty when valid).
export const validate = (values, rules) =>
  Object.fromEntries(
    Object.entries(rules).map(([k, fn]) => [k, fn(values[k] ?? '')]).filter(([, e]) => e)
  )
