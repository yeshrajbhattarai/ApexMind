function Footer() {
  return (
    <footer className="bg-dark text-white px-6 pt-16 pb-8">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-12 md:gap-8 text-center md:text-left">

        <div>
          <h3 className="font-display text-3xl font-bold tracking-tight">
            Apex<span className="text-accent">Mind</span>
          </h3>
          <p className="text-white/50 text-sm mt-3 max-w-xs mx-auto md:mx-0">
            Freelance full-stack developer building production-ready web applications
            and booking systems for small businesses.
          </p>
          <nav className="flex items-center justify-center md:justify-start gap-5 mt-6 text-sm text-white/70">
            <a href="#services" className="hover:text-accent transition-colors">Services</a>
            <a href="#work" className="hover:text-accent transition-colors">Work</a>
            <a href="#about" className="hover:text-accent transition-colors">About</a>
            <a href="#contact" className="hover:text-accent transition-colors">Contact</a>
          </nav>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-center md:justify-start gap-3">
            <span className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center shrink-0">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
            </span>
            <p className="text-sm text-white/70">Gangtok, Sikkim, India</p>
          </div>
          <div className="flex items-center justify-center md:justify-start gap-3">
            <span className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center shrink-0">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
            </span>
            <a href="tel:+919933671823" className="text-sm text-white/70 hover:text-accent transition-colors">+91 99336 71823</a>
          </div>
          <div className="flex items-center justify-center md:justify-start gap-3">
            <span className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center shrink-0">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16v16H4z" stroke="none"/><path d="M3 5h18v14H3z"/><path d="m3 6 9 7 9-7"/></svg>
            </span>
            <a href="mailto:bhattaraiyeshraj@gmail.com" className="text-sm text-white/70 hover:text-accent transition-colors break-all">bhattaraiyeshraj@gmail.com</a>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold text-white mb-2">About</p>
          <p className="text-white/50 text-sm leading-relaxed">
            Currently completing an MCA at Sikkim Manipal Institute of Technology,
            taking on freelance projects alongside.
          </p>
          <div className="flex items-center justify-center md:justify-start gap-3 mt-5">
            <a href="https://github.com/yeshrajbhattarai" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="w-10 h-10 flex items-center justify-center rounded-lg bg-white/10 hover:bg-accent transition-colors">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55v-2.17c-3.2.7-3.87-1.39-3.87-1.39-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.17.08 1.78 1.2 1.78 1.2 1.03 1.77 2.71 1.26 3.37.96.1-.74.4-1.26.72-1.55-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .98-.31 3.2 1.18a11.1 11.1 0 0 1 5.83 0c2.22-1.49 3.2-1.18 3.2-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.43-2.7 5.41-5.27 5.69.41.36.78 1.07.78 2.16v3.2c0 .3.21.66.79.55A11.5 11.5 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5z"/></svg>
            </a>
            <a href="https://linkedin.com/in/yesh-raj-bhattarai-1b1b4a30b" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-10 h-10 flex items-center justify-center rounded-lg bg-white/10 hover:bg-accent transition-colors">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z"/></svg>
            </a>
            <a href="mailto:bhattaraiyeshraj@gmail.com" aria-label="Email" className="w-10 h-10 flex items-center justify-center rounded-lg bg-white/10 hover:bg-accent transition-colors">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 5h18v14H3z"/><path d="m3 6 9 7 9-7"/></svg>
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto border-t border-white/10 mt-12 pt-6 text-center">
        <p className="text-white/40 text-xs">© 2026 ApexMind Technologies. Built by Yesh Raj Bhattarai.</p>
      </div>
    </footer>
  )
}

export default Footer   