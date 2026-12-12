import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef, useState } from 'react'
import { courses, findLesson, getCourse } from '../data/courses'
import {
  defaultProfile, initialCompleted, initialEnrolled, initialGoals,
} from '../data/studentData'
import { loadState, saveState, clearState } from '../services/storage'
import { dayKey } from '../utils/dates'
import { computeAchievements } from '../utils/achievements'
import { allLessons } from '../data/courses'

const AppContext = createContext(null)

const defaults = () => ({
  signedIn: false,
  profile: defaultProfile,
  enrolled: initialEnrolled,
  completed: initialCompleted,
  bookmarks: [],
  notes: {},
  pathDone: [],
  goals: initialGoals,
  goalsDay: dayKey(),
  goalCount: 0,
  studyLog: {},
  lastLesson: { courseId: 'modern-react', lessonId: 'modern-react-m2-l4' },
  settings: {
    theme: 'dark',
    motion: 'system',
    dailyMinutes: 45,
    notifications: { reminders: true, achievements: true, weekly: false },
  },
  messages: [],
})

const hydrate = () => {
  const base = defaults()
  const saved = loadState()
  if (!saved || typeof saved !== 'object') return base
  const merged = {
    ...base,
    ...saved,
    profile: { ...base.profile, ...saved.profile },
    settings: {
      ...base.settings,
      ...saved.settings,
      notifications: { ...base.settings.notifications, ...saved.settings?.notifications },
    },
  }
  // Daily goals reset each day.
  if (merged.goalsDay !== dayKey()) {
    merged.goals = merged.goals.map((g) => ({ ...g, done: false }))
    merged.goalsDay = dayKey()
  }
  return merged
}

const addMinutes = (log, minutes) => {
  const k = dayKey()
  return { ...log, [k]: Math.max(0, (log[k] ?? 0) + minutes) }
}

const uid = () => Math.random().toString(36).slice(2, 9)

function reducer(s, a) {
  switch (a.type) {
    case 'SIGN_IN':
      return { ...s, signedIn: true, profile: { ...s.profile, name: a.name, email: a.email, interests: a.interests ?? s.profile.interests } }
    case 'SIGN_OUT':
      return { ...s, signedIn: false }
    case 'UPDATE_PROFILE':
      return { ...s, profile: { ...s.profile, ...a.patch } }
    case 'ENROLL':
      return s.enrolled.includes(a.id) ? s : { ...s, enrolled: [...s.enrolled, a.id] }
    case 'UNENROLL':
      return { ...s, enrolled: s.enrolled.filter((x) => x !== a.id) }
    case 'TOGGLE_LESSON': {
      const done = s.completed.includes(a.lessonId)
      return {
        ...s,
        enrolled: s.enrolled.includes(a.courseId) ? s.enrolled : [...s.enrolled, a.courseId],
        completed: done ? s.completed.filter((x) => x !== a.lessonId) : [...s.completed, a.lessonId],
        studyLog: addMinutes(s.studyLog, done ? -a.minutes : a.minutes),
        lastLesson: { courseId: a.courseId, lessonId: a.lessonId },
      }
    }
    case 'SET_LAST':
      return { ...s, lastLesson: { courseId: a.courseId, lessonId: a.lessonId } }
    case 'TOGGLE_BOOKMARK':
      return {
        ...s,
        bookmarks: s.bookmarks.includes(a.lessonId)
          ? s.bookmarks.filter((x) => x !== a.lessonId)
          : [...s.bookmarks, a.lessonId],
      }
    case 'SET_NOTE': {
      const notes = { ...s.notes }
      if (a.text.trim()) notes[a.lessonId] = a.text
      else delete notes[a.lessonId]
      return { ...s, notes }
    }
    case 'PATH_COMPLETE':
      return s.pathDone.includes(a.lessonId) ? s : { ...s, pathDone: [...s.pathDone, a.lessonId], studyLog: addMinutes(s.studyLog, 15) }
    case 'PATH_UNDO':
      // Undo only the most recent lesson of the path so order stays sequential.
      return { ...s, pathDone: s.pathDone.filter((x) => x !== a.lessonId), studyLog: addMinutes(s.studyLog, -15) }
    case 'PATH_RESET':
      return { ...s, pathDone: s.pathDone.filter((x) => !a.ids.includes(x)) }
    case 'GOAL_ADD':
      return { ...s, goals: [...s.goals, { id: uid(), text: a.text, done: false }] }
    case 'GOAL_TOGGLE': {
      const g = s.goals.find((x) => x.id === a.id)
      return {
        ...s,
        goals: s.goals.map((x) => (x.id === a.id ? { ...x, done: !x.done } : x)),
        goalCount: g && !g.done ? s.goalCount + 1 : s.goalCount,
      }
    }
    case 'GOAL_REMOVE':
      return { ...s, goals: s.goals.filter((x) => x.id !== a.id) }
    case 'SETTINGS':
      return { ...s, settings: { ...s.settings, ...a.patch } }
    case 'NOTIFICATIONS':
      return { ...s, settings: { ...s.settings, notifications: { ...s.settings.notifications, ...a.patch } } }
    case 'ADD_MESSAGE':
      return { ...s, messages: [...s.messages, { id: uid(), at: new Date().toISOString(), ...a.message }] }
    case 'RESET':
      return defaults()
    default:
      return s
  }
}

const mq = (q) => (typeof window !== 'undefined' && window.matchMedia ? window.matchMedia(q) : null)

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, hydrate)
  const [authMode, setAuthMode] = useState(null) // null | 'signin' | 'signup'
  const [toasts, setToasts] = useState([])
  const [systemDark, setSystemDark] = useState(() => mq('(prefers-color-scheme: dark)')?.matches ?? true)
  const [systemReduce, setSystemReduce] = useState(() => mq('(prefers-reduced-motion: reduce)')?.matches ?? false)

  // Persist everything.
  useEffect(() => { saveState(state) }, [state])

  // Track OS-level preferences.
  useEffect(() => {
    const d = mq('(prefers-color-scheme: dark)')
    const r = mq('(prefers-reduced-motion: reduce)')
    const od = (e) => setSystemDark(e.matches)
    const or = (e) => setSystemReduce(e.matches)
    d?.addEventListener('change', od)
    r?.addEventListener('change', or)
    return () => { d?.removeEventListener('change', od); r?.removeEventListener('change', or) }
  }, [])

  const theme = state.settings.theme === 'system' ? (systemDark ? 'dark' : 'light') : state.settings.theme
  const reduceMotion = state.settings.motion === 'on' ? true : state.settings.motion === 'off' ? false : systemReduce

  useEffect(() => {
    const root = document.documentElement
    root.setAttribute('data-theme', theme)
    root.setAttribute('data-motion', state.settings.motion === 'system' ? 'system' : reduceMotion ? 'reduce' : 'full')
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#09090F' : '#F7F6FB')
  }, [theme, reduceMotion, state.settings.motion])

  // Toasts
  const dismissToast = useCallback((id) => setToasts((t) => t.filter((x) => x.id !== id)), [])
  const toast = useCallback((message, type = 'info') => {
    const id = uid()
    setToasts((t) => [...t.slice(-2), { id, message, type }])
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3800)
  }, [])

  // Derived data
  const completedSet = useMemo(() => new Set(state.completed), [state.completed])
  const bookmarkSet = useMemo(() => new Set(state.bookmarks), [state.bookmarks])
  const enrolledSet = useMemo(() => new Set(state.enrolled), [state.enrolled])
  const todayMinutes = state.studyLog[dayKey()] ?? 0

  const stats = useMemo(() => ({
    lessonsDone: state.completed.length,
    coursesDone: courses.filter((c) => allLessons(c).every((l) => completedSet.has(l.id))).length,
    bookmarks: state.bookmarks.length,
    notes: Object.keys(state.notes).length,
    pathLessons: state.pathDone.length,
    goalsDone: state.goalCount,
    enrolled: state.enrolled.length,
  }), [state, completedSet])

  const achievements = useMemo(() => computeAchievements(stats), [stats])

  // Toast when a new achievement is unlocked (not on first render).
  const prevEarned = useRef(null)
  useEffect(() => {
    const earned = achievements.filter((a) => a.earned).map((a) => a.id)
    if (prevEarned.current && state.settings.notifications.achievements) {
      earned.filter((id) => !prevEarned.current.includes(id)).forEach((id) => {
        toast(`Achievement unlocked: ${achievements.find((a) => a.id === id).title}`, 'success')
      })
    }
    prevEarned.current = earned
  }, [achievements, state.settings.notifications.achievements, toast])

  const actions = useMemo(() => ({
    signIn: (name, email, interests) => dispatch({ type: 'SIGN_IN', name, email, interests }),
    signOut: () => dispatch({ type: 'SIGN_OUT' }),
    updateProfile: (patch) => dispatch({ type: 'UPDATE_PROFILE', patch }),
    enroll: (id) => dispatch({ type: 'ENROLL', id }),
    unenroll: (id) => dispatch({ type: 'UNENROLL', id }),
    toggleLesson: (courseId, lessonId) => {
      const course = getCourse(courseId)
      const found = course && findLesson(course, lessonId)
      if (found) dispatch({ type: 'TOGGLE_LESSON', courseId, lessonId, minutes: found.lesson.minutes })
    },
    setLast: (courseId, lessonId) => dispatch({ type: 'SET_LAST', courseId, lessonId }),
    toggleBookmark: (lessonId) => dispatch({ type: 'TOGGLE_BOOKMARK', lessonId }),
    setNote: (lessonId, text) => dispatch({ type: 'SET_NOTE', lessonId, text }),
    pathComplete: (lessonId) => dispatch({ type: 'PATH_COMPLETE', lessonId }),
    pathUndo: (lessonId) => dispatch({ type: 'PATH_UNDO', lessonId }),
    pathReset: (ids) => dispatch({ type: 'PATH_RESET', ids }),
    addGoal: (text) => dispatch({ type: 'GOAL_ADD', text }),
    toggleGoal: (id) => dispatch({ type: 'GOAL_TOGGLE', id }),
    removeGoal: (id) => dispatch({ type: 'GOAL_REMOVE', id }),
    setSettings: (patch) => dispatch({ type: 'SETTINGS', patch }),
    setNotifications: (patch) => dispatch({ type: 'NOTIFICATIONS', patch }),
    addMessage: (message) => dispatch({ type: 'ADD_MESSAGE', message }),
    resetAll: () => { clearState(); dispatch({ type: 'RESET' }) },
  }), [])

  const value = useMemo(() => ({
    state, actions, completedSet, bookmarkSet, enrolledSet, todayMinutes, stats, achievements,
    theme, reduceMotion, toast, toasts, dismissToast,
    authMode, openAuth: (m = 'signin') => setAuthMode(m), closeAuth: () => setAuthMode(null),
  }), [state, actions, completedSet, bookmarkSet, enrolledSet, todayMinutes, stats, achievements, theme, reduceMotion, toast, toasts, dismissToast, authMode])

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export const useApp = () => {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside <AppProvider>')
  return ctx
}
