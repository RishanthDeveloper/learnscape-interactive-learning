import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { LayoutDashboard, LogOut, Menu, Moon, Settings, Sun, User, X, ChevronDown } from 'lucide-react'
import Logo from '../common/Logo'
import Button from '../common/Button'
import Avatar from '../common/Avatar'
import { useApp } from '../../context/AppContext'
import { startScroll, stopScroll } from '../../animations/lenis'

const links = [
  ['Home', '/'],
  ['Explore', '/explore'],
  ['Learning Paths', '/paths'],
  ['Dashboard', '/dashboard'],
  ['About', '/about'],
]

function UserMenu() {
  const { state, actions, toast } = useApp()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (!open) return
    const onDown = (e) => { if (!ref.current?.contains(e.target)) setOpen(false) }
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('pointerdown', onDown); document.removeEventListener('keydown', onKey) }
  }, [open])

  const go = (to) => { setOpen(false); navigate(to) }
  const item = 'flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm text-muted transition-colors hover:bg-ink/5 hover:text-ink'

  return (
    <div ref={ref} className="relative">
      <button type="button" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 rounded-full border border-line bg-card/70 py-1 pr-3 pl-1 transition-colors hover:border-accent/60">
        <Avatar name={state.profile.name} color={state.profile.avatar} size={32} />
        <span className="hidden max-w-24 truncate text-sm xl:block">{state.profile.name.split(' ')[0]}</span>
        <ChevronDown size={14} className={`text-muted transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div role="menu"
            initial={{ opacity: 0, y: -8, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.16 }}
            className="card absolute right-0 mt-2 w-56 origin-top-right p-2 shadow-2xl">
            <div className="border-b border-line px-3 pt-2 pb-3">
              <p className="truncate text-sm font-medium">{state.profile.name}</p>
              <p className="truncate text-xs text-muted">{state.profile.email}</p>
            </div>
            <div className="pt-2">
              <button role="menuitem" className={item} onClick={() => go('/dashboard')}><LayoutDashboard size={16} />Dashboard</button>
              <button role="menuitem" className={item} onClick={() => go('/profile')}><User size={16} />Profile</button>
              <button role="menuitem" className={item} onClick={() => go('/settings')}><Settings size={16} />Settings</button>
              <button role="menuitem" className={item} onClick={() => { setOpen(false); actions.signOut(); toast('Signed out of the local demo session.'); navigate('/') }}>
                <LogOut size={16} />Sign out
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Navbar() {
  const { state, actions, theme, openAuth } = useApp()
  const [scrolled, setScrolled] = useState(false)
  const [mobile, setMobile] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 16)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => { setMobile(false) }, [pathname])

  useEffect(() => {
    if (!mobile) return
    stopScroll()
    document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && setMobile(false)
    document.addEventListener('keydown', onKey)
    return () => { startScroll(); document.body.style.overflow = ''; document.removeEventListener('keydown', onKey) }
  }, [mobile])

  const toggleTheme = () => actions.setSettings({ theme: theme === 'dark' ? 'light' : 'dark' })

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled || mobile ? 'border-b border-line bg-bg/80 backdrop-blur-xl' : 'border-b border-transparent'}`}>
      <div className={`container-x flex items-center justify-between transition-all duration-300 ${scrolled ? 'h-16' : 'h-20'}`}>
        <Logo />

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {links.map(([label, to]) => (
            <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `relative rounded-full px-4 py-2 text-sm transition-colors ${isActive ? 'text-ink' : 'text-muted hover:text-ink'}`}>
              {({ isActive }) => (
                <>
                  {isActive && <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-ink/8" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                  {label}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button type="button" onClick={toggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            className="grid size-10 place-items-center rounded-full text-muted transition-colors hover:bg-ink/8 hover:text-ink">
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <div className="hidden items-center gap-2 lg:flex">
            {state.signedIn ? <UserMenu /> : (
              <>
                <Button variant="ghost" size="sm" onClick={() => openAuth('signin')}>Sign In</Button>
                <Button size="sm" onClick={() => openAuth('signup')}>Get Started</Button>
              </>
            )}
          </div>
          <button type="button" className="grid size-10 place-items-center rounded-full text-ink hover:bg-ink/8 lg:hidden"
            aria-label={mobile ? 'Close menu' : 'Open menu'} aria-expanded={mobile} aria-controls="mobile-menu" onClick={() => setMobile((m) => !m)}>
            {mobile ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobile && (
          <motion.nav id="mobile-menu" aria-label="Mobile" data-lenis-prevent
            initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'calc(100dvh - 4rem)' }} exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-y-auto border-t border-line bg-bg lg:hidden">
            <div className="container-x flex flex-col gap-1 py-6">
              {links.map(([label, to], i) => (
                <motion.div key={to} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 + i * 0.05 }}>
                  <NavLink to={to} end={to === '/'} className={({ isActive }) => `block rounded-xl px-4 py-4 font-display text-2xl ${isActive ? 'bg-accent/15 text-accent2' : 'text-ink'}`}>{label}</NavLink>
                </motion.div>
              ))}
              <div className="mt-6 flex flex-col gap-3">
                {state.signedIn ? (
                  <>
                    <Button to="/profile" variant="secondary" icon={User}>Profile</Button>
                    <Button to="/settings" variant="secondary" icon={Settings}>Settings</Button>
                    <Button variant="ghost" icon={LogOut} onClick={() => { actions.signOut(); setMobile(false) }}>Sign out</Button>
                  </>
                ) : (
                  <>
                    <Button variant="secondary" size="lg" onClick={() => { setMobile(false); openAuth('signin') }}>Sign In</Button>
                    <Button size="lg" onClick={() => { setMobile(false); openAuth('signup') }}>Get Started</Button>
                  </>
                )}
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
