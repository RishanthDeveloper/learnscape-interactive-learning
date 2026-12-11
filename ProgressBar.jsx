import { motion } from 'motion/react'
import { useApp } from '../../context/AppContext'

export default function ProgressBar({ value, label, className = '', height = 'h-2' }) {
  const { reduceMotion } = useApp()
  const v = Math.min(100, Math.max(0, value))
  return (
    <div
      role="progressbar" aria-valuenow={v} aria-valuemin={0} aria-valuemax={100} aria-label={label}
      className={`w-full overflow-hidden rounded-full bg-ink/10 ${height} ${className}`}
    >
      <motion.div
        className="h-full rounded-full bg-gradient-to-r from-accent to-accent2"
        initial={{ width: 0 }}
        animate={{ width: `${v}%` }}
        transition={{ duration: reduceMotion ? 0 : 0.9, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  )
}
