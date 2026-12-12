import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowUpRight, Clock } from 'lucide-react'
import CourseThumb from './CourseThumb'

export default function FeaturedCard({ course, progress }) {
  return (
    <motion.article whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 300, damping: 26 }}
      className="group relative isolate flex min-h-80 flex-col justify-end overflow-hidden rounded-[1.5rem] border border-line">
      <CourseThumb course={course} size="lg" className="absolute inset-0 -z-10" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/30 to-transparent" aria-hidden="true" />
      <div className="flex flex-col gap-3 p-6 text-white">
        <span className="w-fit rounded-full border border-white/30 bg-white/15 px-3 py-1 text-xs font-medium backdrop-blur">Featured · {course.category}</span>
        <h3 className="text-2xl leading-tight font-semibold">
          <Link to={`/course/${course.slug}`} className="after:absolute after:inset-0 after:content-['']">{course.title}</Link>
        </h3>
        <div className="flex items-center justify-between text-sm text-white/85">
          <span className="inline-flex items-center gap-1.5"><Clock size={14} aria-hidden="true" />{course.duration} · {course.difficulty}</span>
          <span className="inline-flex items-center gap-1 font-medium">
            {progress != null ? `${progress}% done` : 'View course'}
            <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </span>
        </div>
      </div>
    </motion.article>
  )
}
