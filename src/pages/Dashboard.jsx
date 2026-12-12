import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowRight, BookOpen, CalendarClock, Clock, GraduationCap, Layers, Lock, PlayCircle } from 'lucide-react'
import { getCourse } from '../data/courses'
import { monthlyHoursBaseline, upcomingActivities, weeklyBaseline } from '../data/studentData'
import StatCard from '../components/dashboard/StatCard'
import ChartCard from '../components/dashboard/ChartCard'
import WeeklyActivityChart from '../components/dashboard/WeeklyActivityChart'
import HoursChart from '../components/dashboard/HoursChart'
import CompletionChart from '../components/dashboard/CompletionChart'
import GoalsPanel from '../components/dashboard/GoalsPanel'
import CourseThumb from '../components/courses/CourseThumb'
import ProgressBar from '../components/common/ProgressBar'
import ProgressRing from '../components/common/ProgressRing'
import Avatar from '../components/common/Avatar'
import Badge from '../components/common/Badge'
import Button from '../components/common/Button'
import EmptyState from '../components/common/EmptyState'
import { useApp } from '../context/AppContext'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { usePageReveal } from '../animations/useGsapScope'
import { courseProgress, nextLesson } from '../utils/progress'
import { dayKey, lastDays, lastMonths } from '../utils/dates'
import { formatMinutes } from '../utils/format'
import { getIcon } from '../utils/icons'

const greeting = () => {
  const h = new Date().getHours()
  return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'
}

export default function Dashboard() {
  useDocumentTitle('Dashboard')
  const { state, completedSet, todayMinutes, achievements } = useApp()
  const ref = usePageReveal()

  const enrolledCourses = useMemo(() => state.enrolled.map(getCourse).filter(Boolean), [state.enrolled])
  const progress = useMemo(() => enrolledCourses.map((c) => ({ course: c, ...courseProgress(c, completedSet) })), [enrolledCourses, completedSet])
  const totalLessons = progress.reduce((s, p) => s + p.total, 0)
  const doneLessons = progress.reduce((s, p) => s + p.done, 0)
  const overall = totalLessons ? Math.round((doneLessons / totalLessons) * 100) : 0
  const goal = state.settings.dailyMinutes

  const weekly = useMemo(() => lastDays(7).map((d) => ({ ...d, minutes: d.isToday ? todayMinutes : weeklyBaseline[d.dow] })), [todayMinutes])
  const weekTotal = weekly.reduce((s, d) => s + d.minutes, 0)

  const hours = useMemo(() => {
    const monthPrefix = dayKey().slice(0, 7)
    const live = Object.entries(state.studyLog).filter(([k]) => k.startsWith(monthPrefix)).reduce((s, [, v]) => s + v, 0) / 60
    return lastMonths(6).map((month, i, arr) => ({ month, hours: Math.round((monthlyHoursBaseline[i] + (i === arr.length - 1 ? live : 0)) * 10) / 10 }))
  }, [state.studyLog])

  const completion = progress.map((p) => ({ id: p.course.id, name: p.course.short, percent: p.percent, color: p.course.thumb.to }))

  const continueList = progress
    .filter((p) => p.percent < 100)
    .sort((a, b) => (b.course.id === state.lastLesson?.courseId) - (a.course.id === state.lastLesson?.courseId))
    .slice(0, 3)

  const earned = achievements.filter((a) => a.earned)
  const lockedCount = achievements.length - earned.length

  return (
    <div ref={ref} className="pt-28 pb-24">
      <div className="container-x">
        <header className="flex flex-col justify-between gap-6 md:flex-row md:items-end" data-reveal>
          <div>
            <span className="eyebrow">Dashboard</span>
            <h1 className="mt-3 text-4xl leading-tight font-semibold md:text-6xl">{greeting()}, <span className="text-gradient">{state.profile.name.split(' ')[0]}</span>.</h1>
            <p className="mt-3 text-lg text-muted">
              {todayMinutes >= goal ? 'Daily goal reached. Nice work!' : `${formatMinutes(Math.max(0, goal - todayMinutes))} left to hit today's goal.`}
            </p>
          </div>
          {continueList[0] && <Button to={`/course/${continueList[0].course.slug}`} iconRight={ArrowRight} size="lg">Resume {continueList[0].course.short}</Button>}
        </header>

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4" data-stagger>
          <StatCard label="Overall progress" value={`${overall}%`} hint={`${doneLessons}/${totalLessons} lessons`}>
            <ProgressRing value={overall} size={56} stroke={6}><span className="sr-only">{overall}%</span></ProgressRing>
          </StatCard>
          <StatCard icon={GraduationCap} label="Enrolled courses" value={enrolledCourses.length} hint={`${progress.filter((p) => p.percent === 100).length} completed`} tone="sky" />
          <StatCard icon={Clock} label="This week" value={formatMinutes(weekTotal)} hint="Earlier days are demo data" tone="green" />
          <StatCard icon={BookOpen} label="Lessons completed" value={state.completed.length} hint={`${state.bookmarks.length} bookmarked`} tone="amber" />
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <div className="grid gap-6 lg:col-span-2">
            <div className="grid gap-6 md:grid-cols-2">
              <ChartCard title="Weekly study activity" subtitle="Minutes per day · bright bars hit your goal" note="Past days are sample data; today updates as you complete lessons.">
                <WeeklyActivityChart data={weekly} goal={goal} />
              </ChartCard>
              <ChartCard title="Learning hours" subtitle="Last 6 months" note="Historical months are sample data; this month adds your live activity.">
                <HoursChart data={hours} />
              </ChartCard>
            </div>
            <ChartCard title="Course completion" subtitle="Progress across enrolled courses">
              {completion.length ? <CompletionChart data={completion} /> : <p className="py-8 text-center text-muted">Enrol in a course to see completion here.</p>}
            </ChartCard>
          </div>
          <div className="flex flex-col gap-6">
            <GoalsPanel />
            <section className="card p-5 md:p-6" aria-labelledby="up-h">
              <h2 id="up-h" className="mb-4 flex items-center gap-2 text-lg font-semibold"><CalendarClock size={18} className="text-accent2" aria-hidden="true" />Upcoming activities</h2>
              <ul className="divide-y divide-line">
                {upcomingActivities.map((u) => (
                  <li key={u.id}>
                    <Link to={`/course/${u.courseId}`} className="group flex items-center justify-between gap-3 py-3">
                      <span className="min-w-0"><span className="block truncate text-sm font-medium group-hover:text-accent2">{u.title}</span><span className="text-xs text-muted">{u.when} · {u.type}</span></span>
                      <ArrowRight size={16} className="shrink-0 text-muted transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>

        <section className="mt-12" aria-labelledby="cont-h">
          <div className="mb-5 flex items-end justify-between">
            <h2 id="cont-h" className="text-2xl font-semibold">Continue learning</h2>
            <Link to="/explore" className="text-sm text-accent2 hover:underline">Browse all courses</Link>
          </div>
          {continueList.length ? (
            <div className="grid gap-5 md:grid-cols-3" data-stagger>
              {continueList.map(({ course, percent, done, total }) => {
                const next = nextLesson(course, completedSet)
                return (
                  <motion.article key={course.id} whileHover={{ y: -5 }} className="card group relative overflow-hidden">
                    <CourseThumb course={course} className="h-28" />
                    <div className="p-5">
                      <h3 className="font-semibold"><Link to={`/course/${course.slug}?lesson=${next.id}`} className="after:absolute after:inset-0 after:content-['']">{course.title}</Link></h3>
                      <p className="mt-1 flex items-center gap-1.5 truncate text-sm text-muted"><PlayCircle size={14} aria-hidden="true" className="shrink-0 text-accent2" />Next: {next.title}</p>
                      <div className="mt-4"><ProgressBar value={percent} label={`${course.title} progress`} height="h-1.5" /><p className="mt-1.5 text-xs text-muted">{done}/{total} lessons · {percent}%</p></div>
                    </div>
                  </motion.article>
                )
              })}
            </div>
          ) : <EmptyState icon={Layers} title="Nothing in progress" text="Enrol in a course to see it here." action={<Button to="/explore">Explore courses</Button>} />}
        </section>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_2fr]">
          <section className="card p-6" aria-labelledby="prof-h">
            <h2 id="prof-h" className="sr-only">Profile summary</h2>
            <div className="flex items-center gap-4"><Avatar name={state.profile.name} color={state.profile.avatar} size={64} />
              <div className="min-w-0"><p className="truncate text-lg font-semibold">{state.profile.name}</p><p className="truncate text-sm text-muted">{state.profile.email}</p></div></div>
            <p className="mt-4 line-clamp-3 text-sm text-muted">{state.profile.bio}</p>
            <div className="mt-4 flex flex-wrap gap-2">{state.profile.interests.map((i) => <Badge key={i} tone="accent">{i}</Badge>)}</div>
            <Button to="/profile" variant="secondary" size="sm" className="mt-5">Edit profile</Button>
          </section>
          <section className="card p-6" aria-labelledby="ach-h">
            <div className="mb-4 flex items-end justify-between"><h2 id="ach-h" className="text-lg font-semibold">Recent achievements</h2><span className="text-sm text-muted">{earned.length}/{achievements.length} unlocked</span></div>
            {earned.length ? (
              <ul className="grid gap-3 sm:grid-cols-2">
                {earned.slice(-4).reverse().map((a) => { const I = getIcon(a.icon); return (
                  <li key={a.id} className="flex items-center gap-3 rounded-xl border border-line bg-bg2 p-3">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent/15 text-accent2"><I size={20} aria-hidden="true" /></span>
                    <span><span className="block text-sm font-medium">{a.title}</span><span className="text-xs text-muted">{a.text}</span></span>
                  </li>) })}
              </ul>
            ) : <p className="text-muted">Complete a lesson to unlock your first badge.</p>}
            {lockedCount > 0 && <p className="mt-4 flex items-center gap-2 text-xs text-muted"><Lock size={13} aria-hidden="true" />{lockedCount} more to unlock. See them on your <Link to="/profile" className="text-accent2 hover:underline">profile</Link>.</p>}
          </section>
        </div>
      </div>
    </div>
  )
}
