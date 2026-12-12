import { Link } from 'react-router-dom'
import Logo from '../common/Logo'
import SocialIcon from '../common/SocialIcons'

const cols = [
  { title: 'Platform', links: [['Explore courses', '/explore'], ['Learning paths', '/paths'], ['Dashboard', '/dashboard']] },
  { title: 'You', links: [['Profile', '/profile'], ['Settings', '/settings'], ['About', '/about']] },
]
const socials = [
  ['github', 'GitHub', 'https://github.com/RishanthDeveloper/learnscape-interactive-learning'],
  ['linkedin', 'LinkedIn', 'https://www.linkedin.com/'],
  ['x', 'X', 'https://x.com/'],
  ['youtube', 'YouTube', 'https://www.youtube.com/'],
]

export default function Footer() {
  return (
    <footer className="border-t border-line bg-bg2">
      <div className="container-x grid gap-12 py-16 md:grid-cols-[1.5fr_1fr_1fr]">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-4 text-muted">Explore. Learn. Grow. A frontend-only learning universe where all progress stays in your browser.</p>
          <div className="mt-6 flex gap-3">
            {socials.map(([k, label, href]) => (
              <a key={k} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                className="grid size-10 place-items-center rounded-full border border-line text-muted transition-colors hover:border-accent/60 hover:text-ink">
                <SocialIcon name={k} />
              </a>
            ))}
          </div>
        </div>
        {cols.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <h3 className="mb-4 text-sm font-semibold tracking-wide">{c.title}</h3>
            <ul className="space-y-3">
              {c.links.map(([label, to]) => (
                <li key={to}><Link to={to} className="text-muted transition-colors hover:text-ink">{label}</Link></li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-line">
        <div className="container-x flex flex-col gap-2 py-6 text-sm text-muted md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} LearnScape. Demo project; courses, instructors and statistics are sample data.</p>
          <p>Built with React, Vite, GSAP and Motion.</p>
        </div>
      </div>
    </footer>
  )
}
