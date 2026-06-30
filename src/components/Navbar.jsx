import { useState } from 'react'
import logo from '../assets/logo variations/mainlogo-nobg.png'
const links = [
  { href: '#services', label: 'Services' },
  { href: '#work', label: 'Work' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-bg/80 backdrop-blur-md border-b border-surface">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="flex items-center">
          <img src={logo} alt="ApexMind Technologies" className="h-10 md:h-15 w-auto object-contain" />
          <span className="font-display font-semibold text-lg tracking-tight">ApexMind</span>
        </a>

        <nav className="hidden md:flex items-center gap-8 text-sm text-muted">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="relative hover:text-ink transition-colors after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[1.5px] after:w-0 after:bg-accent after:transition-all hover:after:w-full">{link.label}</a>
          ))}
        </nav>

        <a href="#contact" className="hidden md:inline-flex bg-accent text-white text-sm font-medium px-4 py-2 rounded-lg shadow-md shadow-accent/20 hover:bg-accent-2 hover:shadow-accent-2/20 transition-all">Start a Project</a>

        <button onClick={() => setOpen(!open)} className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg border border-surface" aria-label="Toggle menu">
          <div className="flex flex-col gap-1.5">
            <span className={`block w-5 h-[1.5px] bg-ink transition-transform ${open ? 'rotate-45 translate-y-[6.5px]' : ''}`} />
            <span className={`block w-5 h-[1.5px] bg-ink transition-opacity ${open ? 'opacity-0' : ''}`} />
            <span className={`block w-5 h-[1.5px] bg-ink transition-transform ${open ? '-rotate-45 -translate-y-[6.5px]' : ''}`} />
          </div>
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-surface bg-bg px-6 py-4 flex flex-col gap-4">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="text-muted hover:text-ink transition-colors">{link.label}</a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)} className="bg-accent text-white text-sm font-medium px-4 py-2 rounded-lg text-center">Start a Project</a>
        </div>
      )}
    </header>
  )
}

export default Navbar