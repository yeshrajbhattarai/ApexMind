import { MapPin, Phone, Mail } from 'lucide-react'
import { footerLinks } from '../../data/nav'
import Container from '../ui/Container'

function GithubIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55v-2.17c-3.2.7-3.87-1.39-3.87-1.39-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.17.08 1.78 1.2 1.78 1.2 1.03 1.77 2.71 1.26 3.37.96.1-.74.4-1.26.72-1.55-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .98-.31 3.2 1.18a11.1 11.1 0 0 1 5.83 0c2.22-1.49 3.2-1.18 3.2-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.43-2.7 5.41-5.27 5.69.41.36.78 1.07.78 2.16v3.2c0 .3.21.66.79.55A11.5 11.5 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5z" />
    </svg>
  )
}

function LinkedinIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z" />
    </svg>
  )
}

const socialIcons = [
  { href: 'https://github.com/yeshrajbhattarai', label: 'GitHub', Icon: GithubIcon },
  { href: 'https://linkedin.com/in/yesh-raj-bhattarai-1b1b4a30b', label: 'LinkedIn', Icon: LinkedinIcon },
  { href: 'mailto:bhattaraiyeshraj@gmail.com', label: 'Email', Icon: Mail },
]

function Footer() {
  return (
    <footer className="bg-surface border-t border-border px-6 pt-16 pb-8">
      <Container className="px-0! grid md:grid-cols-3 gap-12 md:gap-8 text-center md:text-left">
        <div>
          <h3 className="font-display text-3xl font-bold tracking-tight">
            Apex<span className="text-accent">Mind</span>
          </h3>
          <p className="text-muted text-sm mt-3 max-w-xs mx-auto md:mx-0">
            Freelance full-stack developer building production-ready web applications and booking
            systems for small businesses.
          </p>
          <nav className="flex items-center justify-center md:justify-start gap-5 mt-6 text-sm text-muted">
            {footerLinks.map((link) => (
              <a key={link.href} href={link.href} className="hover:text-accent transition-colors duration-base">
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-center md:justify-start gap-3">
            <span className="w-9 h-9 rounded-full bg-surface-2 flex items-center justify-center shrink-0">
              <MapPin className="w-4 h-4" aria-hidden="true" />
            </span>
            <p className="text-sm text-muted">Gangtok, Sikkim, India</p>
          </div>
          <div className="flex items-center justify-center md:justify-start gap-3">
            <span className="w-9 h-9 rounded-full bg-surface-2 flex items-center justify-center shrink-0">
              <Phone className="w-4 h-4" aria-hidden="true" />
            </span>
            <a href="tel:+919933671823" className="text-sm text-muted hover:text-accent transition-colors duration-base">
              +91 99336 71823
            </a>
          </div>
          <div className="flex items-center justify-center md:justify-start gap-3">
            <span className="w-9 h-9 rounded-full bg-surface-2 flex items-center justify-center shrink-0">
              <Mail className="w-4 h-4" aria-hidden="true" />
            </span>
            <a
              href="mailto:bhattaraiyeshraj@gmail.com"
              className="text-sm text-muted hover:text-accent transition-colors duration-base break-all"
            >
              bhattaraiyeshraj@gmail.com
            </a>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold text-ink mb-2">About</p>
          <p className="text-muted text-sm leading-relaxed">
            Currently completing an MCA at Sikkim Manipal Institute of Technology, taking on
            freelance projects alongside.
          </p>
          <div className="flex items-center justify-center md:justify-start gap-3 mt-5">
            {socialIcons.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                aria-label={label}
                className="w-10 h-10 flex items-center justify-center rounded-md bg-surface-2 hover:bg-accent hover:text-white transition-colors duration-base"
              >
                <Icon className="w-[18px] h-[18px]" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </Container>

      <Container className="px-0! border-t border-border mt-12 pt-6 text-center">
        <p className="text-muted-2 text-xs">© 2026 ApexMind Technologies. Built by Yesh Raj Bhattarai.</p>
      </Container>
    </footer>
  )
}

export default Footer
