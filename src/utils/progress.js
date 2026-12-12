import { allLessons } from '../data/courses'
import { pct } from './format'

export const courseProgress = (course, completedSet) => {
  const lessons = allLessons(course)
  const done = lessons.filter((l) => completedSet.has(l.id)).length
  return { done, total: lessons.length, percent: pct(done, lessons.length) }
}

export const nextLesson = (course, completedSet) =>
  allLessons(course).find((l) => !completedSet.has(l.id)) ?? null
