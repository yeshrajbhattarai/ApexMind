import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { AnimatePresence, m } from 'motion/react'
import logo from '../../assets/logo variations/mainlogo-nobg.png'
import { navLinks } from '../../data/nav'
import useScrollSpy from '../../lib/hooks/useScrollSpy'
import Container from '../ui/Container'
import Button from '../ui/Button'
import { cn } from '../../lib/utils/cn'

const sectionIds = navLinks.map((link) => link.href.replace('#', ''))

function Navbar() {
  const [open, setOpen] = useState(false)
  const activeId = useScrollSpy(sectionIds)

  return (
    <header className="sticky top-0 z-50 bg-bg/70 backdrop-blur-xl border-b border-border">
      <Container className="py-4 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <img src={logo} alt="ApexMind Technologies" width={1927} height={1182} className="h-9 md:h-11 w-auto object-contain" />
          <span className="font-display font-semibold text-lg tracking-tight">ApexMind</span>
        </a>

        <nav className="hidden md:flex items-center gap-8 text-sm">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={cn(
                'relative py-1 transition-colors duration-base',
                activeId === link.href.replace('#', '') ? 'text-ink' : 'text-muted hover:text-ink'
              )}
            >
              {link.label}
              {activeId === link.href.replace('#', '') && (
                <m.span
                  layoutId="nav-underline"
                  className="absolute left-0 -bottom-1 h-[1.5px] w-full bg-accent"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </a>
          ))}
        </nav>

        <Button as="a" href="#contact" variant="primary" className="hidden md:inline-flex px-4! py-2! text-sm">
          Start a project
        </Button>

        <button
          onClick={() => setOpen((prev) => !prev)}
          className="md:hidden w-10 h-10 flex items-center justify-center rounded-md border border-border"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </Container>

      <AnimatePresence>
        {open && (
          <m.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden overflow-hidden border-t border-border bg-bg"
          >
            <div className="px-6 py-5 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-muted hover:text-ink transition-colors duration-base"
                >
                  {link.label}
                </a>
              ))}
              <Button as="a" href="#contact" variant="primary" onClick={() => setOpen(false)} magnetic={false} className="justify-center">
                Start a project
              </Button>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
