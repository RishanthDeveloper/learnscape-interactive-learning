import { AnimatePresence, motion } from 'motion/react'
import { CheckCircle2, Info, X } from 'lucide-react'
import { useApp } from '../../context/AppContext'

export default function Toaster() {
  const { toasts, dismissToast } = useApp()
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-[120] flex flex-col items-center gap-2 px-4" aria-live="polite">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id} layout
            initial={{ opacity: 0, y: 20, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="card pointer-events-auto flex max-w-md items-center gap-3 px-4 py-3 text-sm shadow-xl"
          >
            {t.type === 'success' ? <CheckCircle2 size={18} className="shrink-0 text-emerald-400" /> : <Info size={18} className="shrink-0 text-accent2" />}
            <span>{t.message}</span>
            <button type="button" onClick={() => dismissToast(t.id)} aria-label="Dismiss notification" className="ml-1 text-muted hover:text-ink"><X size={16} /></button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
