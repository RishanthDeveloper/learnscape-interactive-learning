// Achievements are derived from real local state; nothing is stored separately.
export const ACHIEVEMENTS = [
  { id: 'first-lesson', icon: 'Zap', title: 'First Steps', text: 'Complete your first lesson.', test: (s) => s.lessonsDone >= 1 },
  { id: 'ten-lessons', icon: 'Flame', title: 'On a Roll', text: 'Complete 10 lessons.', test: (s) => s.lessonsDone >= 10 },
  { id: 'twenty-lessons', icon: 'Star', title: 'Dedicated', text: 'Complete 20 lessons.', test: (s) => s.lessonsDone >= 20 },
  { id: 'course-complete', icon: 'GraduationCap', title: 'Course Finisher', text: 'Finish an entire course.', test: (s) => s.coursesDone >= 1 },
  { id: 'bookworm', icon: 'Bookmark', title: 'Bookworm', text: 'Bookmark 3 lessons.', test: (s) => s.bookmarks >= 3 },
  { id: 'note-taker', icon: 'StickyNote', title: 'Note Taker', text: 'Write a lesson note.', test: (s) => s.notes >= 1 },
  { id: 'path-explorer', icon: 'Map', title: 'Path Explorer', text: 'Complete a path lesson.', test: (s) => s.pathLessons >= 1 },
  { id: 'goal-getter', icon: 'Target', title: 'Goal Getter', text: 'Tick off a daily goal.', test: (s) => s.goalsDone >= 1 },
  { id: 'enrolled-3', icon: 'BookOpen', title: 'Curious Mind', text: 'Enrol in 3 courses.', test: (s) => s.enrolled >= 3 },
]

export const computeAchievements = (stats) =>
  ACHIEVEMENTS.map((a) => ({ ...a, earned: a.test(stats) }))
