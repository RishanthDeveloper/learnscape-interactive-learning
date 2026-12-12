import { CATEGORIES, courses } from '../../data/courses'
import { ACHIEVEMENTS } from '../../utils/achievements'
import CountUp from '../animations/CountUp'
import Badge from '../common/Badge'

const totalLessons = courses.reduce((s, c) => s + c.lessonCount, 0)
const totalHours = Math.round(courses.reduce((s, c) => s + c.totalMinutes, 0) / 60)

const stats = [
  { value: courses.length, label: 'Courses', note: 'in the sample catalog' },
  { value: totalHours, suffix: '+', label: 'Learning hours', note: 'of lesson content' },
  { value: CATEGORIES.length, label: 'Subject categories', note: 'from code to business' },
  { value: ACHIEVEMENTS.length, label: 'Achievement badges', note: 'to unlock' },
]

export default function Stats() {
  return (
    <section data-orb="#7c3aed" aria-labelledby="stats-h" className="relative py-24 md:py-32">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="stats-h" className="max-w-2xl text-4xl leading-[1.05] font-semibold md:text-6xl">The numbers behind the universe.</h2>
          <Badge tone="accent">Demo statistics · computed from the local sample catalog</Badge>
        </div>
        <dl className="mt-14 grid gap-px overflow-hidden rounded-[1.5rem] border border-line bg-[var(--c-line)] sm:grid-cols-2 lg:grid-cols-4" data-stagger>
          {stats.map((s) => (
            <div key={s.label} className="bg-card p-8">
              <dd className="font-display text-6xl font-semibold text-gradient md:text-7xl"><CountUp to={s.value} suffix={s.suffix} /></dd>
              <dt className="mt-4 text-lg font-medium">{s.label}</dt>
              <p className="text-sm text-muted">{s.note}</p>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-sm text-muted">Includes {totalLessons} lessons across {courses.length} courses.</p>
      </div>
    </section>
  )
}
