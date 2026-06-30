import ContactForm from './ContactForm'

function CtaBanner() {
  return (
    <section id="contact" className="py-16 md:py-28 px-4 sm:px-6 scroll-mt-24">
      <div className="max-w-4xl mx-auto rounded-2xl sm:rounded-3xl bg-dark text-white p-6 sm:p-10 md:p-16 text-center relative overflow-hidden">
        <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[300px] sm:w-[400px] h-[300px] sm:h-[400px] bg-accent/20 rounded-full blur-3xl pointer-events-none" />
        <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight mb-3 sm:mb-4 relative">Have a project in mind?</h2>
        <p className="text-white/60 text-sm sm:text-base max-w-xl mx-auto mb-3 relative">Tell me what you're trying to build — I'll get back to you within a day with honest feedback on scope and timeline.</p>
        <a href="tel:+919933671823" className="text-white/80 text-sm font-medium hover:text-accent transition-colors mb-6 sm:mb-8 inline-block relative">
          Or call directly: +91 99336 71823
        </a>
        <div className="relative max-w-md mx-auto">
          <ContactForm />
          <div className="flex items-center gap-3 my-5 sm:my-6">
            <span className="flex-1 h-px bg-white/15" />
            <span className="text-white/40 text-xs uppercase tracking-wide">or reach me directly</span>
            <span className="flex-1 h-px bg-white/15" />
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <a href="mailto:bhattaraiyeshraj@gmail.com" className="bg-accent text-white text-sm sm:text-base font-medium px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg shadow-lg shadow-accent/30 hover:bg-accent-2 transition-all inline-flex items-center gap-2">Email me <span aria-hidden="true">→</span></a>
            <a href="https://wa.me/919933671823" target="_blank" rel="noopener noreferrer" className="bg-white/10 text-white text-sm sm:text-base font-medium px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg border border-white/20 hover:bg-white/20 transition-colors">WhatsApp me</a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CtaBanner