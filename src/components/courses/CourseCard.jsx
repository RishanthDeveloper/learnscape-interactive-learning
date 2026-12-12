import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { BookOpen, Clock } from 'lucide-react'
import CourseThumb from './CourseThumb'
import Badge from '../common/Badge'
import ProgressBar from '../common/ProgressBar'

const tone = { Beginner: 'success', Intermediate: 'warn', Advanced: 'accent' }

export default function CourseCard({ course, progress }) {
  const enrolled = progress != null
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }}
      whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 300, damping: 28 }}
      className="card group relative flex flex-col overflow-hidden transition-colors hover:border-accent/50"
    >
      <CourseThumb course={course} className="aspect-[16/10]" />
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium tracking-wide text-accent2 uppercase">{course.category}</span>
          <Badge tone={tone[course.difficulty]}>{course.difficulty}</Badge>
        </div>
        <h3 className="text-xl leading-snug font-semibold">
          <Link to={`/course/${course.slug}`} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-offset-[-3px]">
            {course.title}
          </Link>
        </h3>
        <p className="line-clamp-2 text-sm text-muted">{course.description}</p>
        <p className="text-sm text-muted">by <span className="text-ink">{course.instructor.name}</span></p>
        <div className="mt-auto flex items-center gap-4 pt-2 text-xs text-muted">
          <span className="inline-flex items-center gap-1.5"><Clock size={14} aria-hidden="true" />{course.duration}</span>
          <span className="inline-flex items-center gap-1.5"><BookOpen size={14} aria-hidden="true" />{course.lessonCount} lessons</span>
        </div>
        {enrolled && (
          <div className="pt-1">
            <div className="mb-1.5 flex justify-between text-xs"><span className="text-muted">Progress</span><span className="font-medium">{progress}%</span></div>
            <ProgressBar value={progress} label={`${course.title} progress`} height="h-1.5" />
          </div>
        )}
      </div>
    </motion.article>
  )
}
