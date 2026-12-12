import { motion } from 'motion/react'
import { Link } from 'react-router-dom'

const MotionLink = motion.create(Link)

const variants = {
  primary: 'bg-accent text-white shadow-[0_10px_30px_-10px_rgba(139,92,246,0.8)] hover:bg-[#7c3aed]',
  secondary: 'border border-line bg-card/70 text-ink backdrop-blur hover:border-accent/60',
  ghost: 'text-muted hover:text-ink hover:bg-ink/5',
  danger: 'border border-red-500/40 text-red-400 hover:bg-red-500/10',
}
const sizes = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-6 text-sm',
  lg: 'h-12 px-7 text-base',
}

// Renders a router <Link> when `to` is given, an <a> when `href` is given, otherwise a <button>.
export default function Button({ to, href, variant = 'primary', size = 'md', icon: Icon, iconRight: IconRight, className = '', children, ...rest }) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap select-none transition-colors disabled:opacity-50 disabled:pointer-events-none ${variants[variant]} ${sizes[size]} ${className}`
  const motionProps = { whileHover: { scale: 1.03 }, whileTap: { scale: 0.97 }, transition: { type: 'spring', stiffness: 400, damping: 22 } }
  const inner = (
    <>
      {Icon && <Icon size={18} aria-hidden="true" />}
      {children}
      {IconRight && <IconRight size={18} aria-hidden="true" />}
    </>
  )
  if (to) return <MotionLink to={to} className={cls} {...motionProps} {...rest}>{inner}</MotionLink>
  if (href) return <motion.a href={href} className={cls} {...motionProps} {...rest}>{inner}</motion.a>
  return <motion.button type="button" className={cls} {...motionProps} {...rest}>{inner}</motion.button>
}
