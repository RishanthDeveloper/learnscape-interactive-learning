import { motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import { Atom, Code2, Cpu, FlaskConical, GraduationCap, PenTool, Sigma, Briefcase, Flame, PlayCircle } from 'lucide-react'
import ProgressBar from '../common/ProgressBar'
import { useApp } from '../../context/AppContext'
import { findLesson, getCourse } from '../../data/courses'

const rings = [
  { inset: '0%', cls: 'orbit-cw', rev: 'orbit-ccw', items: [[Code2, '50%', '0%'], [Sigma, '50%', '100%']] },
  { inset: '13%', cls: 'orbit-ccw-fast', rev: 'orbit-cw-fast', items: [[FlaskConical, '0%', '50%'], [PenTool, '100%', '50%']] },
  { inset: '27%', cls: 'orbit-cw-fast', rev: 'orbit-ccw-fast', items: [[Briefcase, '14.6%', '14.6%'], [Cpu, '85.4%', '85.4%']] },
]

function Float({ children, className, depth, mx, my, delay = 0 }) {
  const x = useTransform(mx, (v) => v * depth)
  const y = useTransform(my, (v) => v * depth)
  return (
    <motion.div style={{ x, y }} className={`absolute ${className}`}>
      <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 5 + delay, repeat: Infinity, ease: 'easeInOut', delay }}>{children}</motion.div>
    </motion.div>
  )
}

export default function HeroVisual() {
  const { state, todayMinutes, reduceMotion } = useApp()
  const mx = useSpring(useMotionValue(0), { stiffness: 80, damping: 20 })
  const my = useSpring(useMotionValue(0), { stiffness: 80, damping: 20 })

  const onMove = (e) => {
    if (reduceMotion) return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 2)
    my.set(((e.clientY - r.top) / r.height - 0.5) * 2)
  }
  const onLeave = () => { mx.set(0); my.set(0) }

  const goal = state.settings.dailyMinutes
  const pct = Math.min(100, Math.round((todayMinutes / goal) * 100))
  const course = getCourse(state.lastLesson?.courseId)
  const next = course && findLesson(course, state.lastLesson.lessonId)

  return (
    <div className="hero-visual relative mx-auto aspect-square w-full max-w-[34rem]" onPointerMove={onMove} onPointerLeave={onLeave} aria-label="Illustration of a learning universe with subjects orbiting a central graduation cap" role="img">
      <div className="absolute inset-[18%] rounded-full bg-accent/30 blur-3xl" aria-hidden="true" />
      {rings.map((r, i) => (
        <div key={i} className={`absolute rounded-full border border-dashed border-accent/30 ${r.cls}`} style={{ inset: r.inset }} aria-hidden="true">
          {r.items.map(([Icon, left, top], j) => (
            <span key={j} className="absolute size-0" style={{ left, top }}>
              <span className={`absolute -top-6 -left-6 grid size-12 place-items-center rounded-2xl border border-line bg-card text-accent2 shadow-lg ${r.rev}`}><Icon size={20} /></span>
            </span>
          ))}
        </div>
      ))}
      <div className="absolute inset-[40%] grid place-items-center rounded-full bg-gradient-to-br from-accent2 to-accent shadow-[0_0_80px_10px_rgba(139,92,246,0.55)]" aria-hidden="true">
        <GraduationCap size={40} className="text-white" />
      </div>

      <Float className="top-[4%] -left-2 sm:-left-8" depth={14} mx={mx} my={my}>
        <div className="card w-52 p-4 shadow-2xl backdrop-blur-md">
          <p className="mb-2 flex items-center justify-between text-xs text-muted"><span>Today's goal</span><span className="font-semibold text-ink">{pct}%</span></p>
          <ProgressBar value={pct} label="Today's study goal" height="h-1.5" />
          <p className="mt-2 text-xs text-muted">{todayMinutes} of {goal} min</p>
        </div>
      </Float>
      <Float className="right-0 bottom-[6%] sm:-right-6" depth={-18} mx={mx} my={my} delay={0.8}>
        <div className="card flex w-60 items-center gap-3 p-4 shadow-2xl backdrop-blur-md">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent/20 text-accent2"><PlayCircle size={20} /></span>
          <div className="min-w-0"><p className="text-xs text-muted">Continue learning</p><p className="truncate text-sm font-medium">{next ? next.lesson.title : 'Pick a course'}</p></div>
        </div>
      </Float>
      <Float className="top-[44%] right-[-2%] hidden sm:block" depth={10} mx={mx} my={my} delay={1.6}>
        <div className="card flex items-center gap-2 px-4 py-2.5 shadow-2xl backdrop-blur-md"><Flame size={16} className="text-amber-400" /><span className="text-sm font-medium">{state.completed.length} lessons done</span></div>
      </Float>
      <Float className="bottom-[22%] left-[-4%] hidden sm:block" depth={-8} mx={mx} my={my} delay={2.2}>
        <div className="card flex items-center gap-2 px-4 py-2.5 shadow-2xl backdrop-blur-md"><Atom size={16} className="text-accent2" /><span className="text-sm font-medium">6 subjects</span></div>
      </Float>
    </div>
  )
}
