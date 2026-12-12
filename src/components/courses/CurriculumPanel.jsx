import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Bookmark, CheckCircle2, ChevronDown, Circle, PlayCircle } from 'lucide-react'
import { useApp } from '../../context/AppContext'

// Expandable modules with a clickable lesson list. Shows completion, bookmarks and the active lesson.
export default function CurriculumPanel({ course, activeId, onSelect }) {
  const { completedSet, bookmarkSet } = useApp()
  const activeModule = course.modules.find((m) => m.lessons.some((l) => l.id === activeId))?.id
  const [open, setOpen] = useState(() => new Set([activeModule ?? course.modules[0].id]))

  // Keep the module containing the active lesson open (e.g. after pressing Next).
  useEffect(() => { if (activeModule) setOpen((s) => (s.has(activeModule) ? s : new Set([...s, activeModule]))) }, [activeModule])

  const toggle = (id) => setOpen((s) => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n })

  return (
    <div className="flex flex-col gap-3">
      {course.modules.map((m, mi) => {
        const done = m.lessons.filter((l) => completedSet.has(l.id)).length
        const isOpen = open.has(m.id)
        return (
          <div key={m.id} className="card overflow-hidden">
            <button type="button" aria-expanded={isOpen} aria-controls={`panel-${m.id}`} onClick={() => toggle(m.id)}
              className="flex w-full items-center gap-3 p-4 text-left">
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-accent/15 text-sm font-semibold text-accent2">{mi + 1}</span>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-medium">{m.title}</span>
                <span className="text-xs text-muted">{done}/{m.lessons.length} lessons</span>
              </span>
              <ChevronDown size={18} className={`shrink-0 text-muted transition-transform ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.ul id={`panel-${m.id}`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden border-t border-line">
                  {m.lessons.map((l) => {
                    const complete = completedSet.has(l.id)
                    const active = l.id === activeId
                    return (
                      <li key={l.id}>
                        <button type="button" onClick={() => onSelect(l.id)} aria-current={active ? 'true' : undefined}
                          className={`flex w-full items-center gap-3 px-4 py-3 text-left text-sm transition-colors hover:bg-ink/5 ${active ? 'bg-accent/10' : ''}`}>
                          {complete ? <CheckCircle2 size={18} className="shrink-0 text-emerald-400" aria-label="Completed" />
                            : active ? <PlayCircle size={18} className="shrink-0 text-accent2" aria-label="Current lesson" />
                              : <Circle size={18} className="shrink-0 text-muted/60" aria-label="Not started" />}
                          <span className={`min-w-0 flex-1 truncate ${active ? 'font-medium text-ink' : 'text-muted'}`}>{l.title}</span>
                          {bookmarkSet.has(l.id) && <Bookmark size={14} className="shrink-0 fill-accent2 text-accent2" aria-label="Bookmarked" />}
                          <span className="shrink-0 text-xs text-muted">{l.minutes}m</span>
                        </button>
                      </li>
                    )
                  })}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
