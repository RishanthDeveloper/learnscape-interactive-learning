import { courses, allLessons } from './courses'

// Demo student. Everything here is local sample data.
export const defaultProfile = {
  name: 'Alex Morgan',
  email: 'alex.morgan@example.com',
  bio: 'Curious learner exploring web development and design. Currently building my first full React project.',
  interests: ['Programming', 'Design'],
  avatar: 'violet',
}

export const INTERESTS = ['Programming', 'Mathematics', 'Science', 'Design', 'Business', 'Technology', 'Data', 'Writing']

export const AVATARS = {
  violet: ['#8b5cf6', '#c4b5fd'],
  rose: ['#e11d48', '#fda4af'],
  amber: ['#d97706', '#fcd34d'],
  emerald: ['#059669', '#6ee7b7'],
  sky: ['#0284c7', '#7dd3fc'],
}

// Which courses the demo student starts enrolled in, and how many lessons they have finished.
const SEED = { 'modern-react': 6, 'python-everyone': 4, 'ui-ux-fundamentals': 2, 'java-essentials': 3 }

export const initialEnrolled = Object.keys(SEED)

export const initialCompleted = courses.flatMap((c) =>
  SEED[c.id] ? allLessons(c).slice(0, SEED[c.id]).map((l) => l.id) : []
)

export const initialGoals = [
  { id: 'g1', text: 'Finish one lesson', done: false },
  { id: 'g2', text: 'Review yesterday\'s notes', done: false },
  { id: 'g3', text: 'Practise for 20 minutes', done: false },
]

// Demo study minutes per weekday (index 0 = Sunday). Today's value is replaced by live data.
export const weeklyBaseline = [30, 55, 40, 65, 50, 35, 20]

// Demo monthly learning hours. The latest month is offset by live activity.
export const monthlyHoursBaseline = [14, 19, 22, 17, 26, 21]

export const upcomingActivities = [
  { id: 'u1', title: 'Finish "Forms and validation"', courseId: 'modern-react', when: 'Today', type: 'Lesson' },
  { id: 'u2', title: 'Practise Python loops', courseId: 'python-everyone', when: 'Tomorrow', type: 'Practice' },
  { id: 'u3', title: 'Wireframe a mobile screen', courseId: 'ui-ux-fundamentals', when: 'In 2 days', type: 'Project' },
  { id: 'u4', title: 'Weekly review of notes', courseId: 'java-essentials', when: 'Sunday', type: 'Review' },
]

export const testimonials = [
  { id: 't1', name: 'Sample Student A', role: 'Aspiring frontend developer', quote: 'The learning path view finally showed me what to study next instead of just a pile of courses.' },
  { id: 't2', name: 'Sample Student B', role: 'Career switcher', quote: 'Marking lessons complete and watching progress move kept me coming back every day.' },
  { id: 't3', name: 'Sample Student C', role: 'Design student', quote: 'Notes and bookmarks inside each lesson made revision so much quicker.' },
]

export const journeyMilestones = [
  { id: 'j1', icon: 'Compass', title: 'Discover', text: 'Browse subjects and find what sparks your curiosity.' },
  { id: 'j2', icon: 'Map', title: 'Plan', text: 'Pick a learning path with clear beginner-to-advanced stages.' },
  { id: 'j3', icon: 'BookOpen', title: 'Learn', text: 'Work through lessons, take notes and bookmark key ideas.' },
  { id: 'j4', icon: 'Target', title: 'Practise', text: 'Hit daily goals and build a steady study rhythm.' },
  { id: 'j5', icon: 'Trophy', title: 'Achieve', text: 'Earn badges as you finish lessons, courses and paths.' },
]
