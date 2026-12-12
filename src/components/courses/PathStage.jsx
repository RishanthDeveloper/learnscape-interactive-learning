import { AnimatePresence, motion } from 'motion/react'
import { CheckCircle2, ChevronDown, Lock, PlayCircle, Undo2 } from 'lucide-react'
import Badge from '../common/Badge'
import Button from '../common/Button'
import ProgressBar from '../common/ProgressBar'

const levelTone = { Beginner: 'success', Intermediate: 'warn', Advanced: 'accent' }

export default function PathStage({ stage, index, status, expanded, onToggle, doneSet, nextId, lastDoneId, onComplete, onUndo }) {
  const done = stage.lessons.filter((l) => doneSet.has(l.id)).length
  const percent = Math.round((done / stage.lessons.length) * 100)
  const locked = status === 'locked'

  return (
    <div id={`stage-${stage.id}`} className={`card overflow-hidden transition-colors ${status === 'current' ? 'border-accent/50' : ''} ${locked ? 'opacity-80' : ''}`}>
      <button type="button" aria-expanded={expanded} aria-controls={`body-${stage.id}`} onClick={onToggle} className="flex w-full items-start gap-4 p-5 text-left">
        <div className="min-w-0 flex-1">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <Badge tone={levelTone[stage.level]}>{stage.level}</Badge>
            <span className="text-xs text-muted">Stage {index + 1}</span>
            {status === 'completed' && <Badge tone="success"><CheckCircle2 size={12} aria-hidden="true" />Completed</Badge>}
            {locked && <Badge tone="neutral"><Lock size={12} aria-hidden="true" />Locked</Badge>}
          </div>
          <h3 className="text-xl font-semibold">{stage.title}</h3>
          <p className="mt-1 text-sm text-muted">{stage.description}</p>
          <div className="mt-4 flex items-center gap-3">
            <ProgressBar value={percent} label={`${stage.title} progress`} height="h-1.5" />
            <span className="shrink-0 text-xs text-muted">{done}/{stage.lessons.length}</span>
          </div>
        </div>
        <ChevronDown size={20} className={`mt-1 shrink-0 text-muted transition-transform ${expanded ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div id={`body-${stage.id}`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden border-t border-line">
            <div className="flex flex-wrap gap-2 px-5 pt-4">
              {stage.topics.map((t) => <Badge key={t} tone="neutral">{t}</Badge>)}
            </div>
            <ul className="p-3">
              {stage.lessons.map((l) => {
                const isDone = doneSet.has(l.id)
                const isCurrent = l.id === nextId
                return (
                  <li key={l.id} className={`flex items-center gap-3 rounded-xl px-3 py-3 ${isCurrent ? 'bg-accent/10' : ''}`}>
                    {isDone ? <CheckCircle2 size={20} className="shrink-0 text-emerald-400" aria-label="Completed" />
                      : isCurrent ? <PlayCircle size={20} className="shrink-0 text-accent2" aria-label="Current lesson" />
                        : <Lock size={18} className="shrink-0 text-muted/60" aria-label="Locked" />}
                    <span className={`min-w-0 flex-1 text-sm ${isCurrent ? 'font-medium' : isDone ? 'text-muted line-through decoration-muted/40' : 'text-muted'}`}>{l.title}</span>
                    {isCurrent && <Button size="sm" onClick={() => onComplete(l.id)}>Complete lesson</Button>}
                    {l.id === lastDoneId && (
                      <button type="button" onClick={() => onUndo(l.id)} aria-label={`Undo completion of ${l.title}`} className="grid size-8 place-items-center rounded-full text-muted hover:bg-ink/10 hover:text-ink"><Undo2 size={16} /></button>
                    )}
                  </li>
                )
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
