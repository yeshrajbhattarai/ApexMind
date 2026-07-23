import { ArrowRight } from 'lucide-react'
import { m } from 'motion/react'
import ContactForm from '../forms/ContactForm'
import { fadeUp, viewportOnce } from '../../lib/animations/variants'
import { useRevealProps } from '../../lib/animations/useReveal'
import Container from '../ui/Container'
import Button from '../ui/Button'

function CtaBanner() {
  const reveal = useRevealProps(fadeUp, viewportOnce)

  return (
    <section id="contact" className="py-16 md:py-section-lg px-4 sm:px-0 scroll-mt-24">
      <Container size="narrow">
        <m.div
          {...reveal}
          className="rounded-2xl sm:rounded-3xl bg-surface border border-border p-6 sm:p-10 md:p-16 text-center relative overflow-hidden"
        >
          <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[300px] sm:w-[400px] h-[300px] sm:h-[400px] bg-accent/20 rounded-full blur-3xl pointer-events-none" />
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight mb-3 sm:mb-4 relative">
            Have a project in mind?
          </h2>
          <p className="text-muted text-sm sm:text-base max-w-xl mx-auto mb-3 relative">
            Tell me what you're trying to build — I'll get back to you within a day with honest
            feedback on scope and timeline.
          </p>
          <a
            href="tel:+919933671823"
            className="text-muted hover:text-accent transition-colors duration-base mb-6 sm:mb-8 inline-block relative text-sm font-medium"
          >
            Or call directly: +91 99336 71823
          </a>
          <div className="relative max-w-md mx-auto">
            <ContactForm />
            <div className="flex items-center gap-3 my-5 sm:my-6">
              <span className="flex-1 h-px bg-border" />
              <span className="text-muted-2 text-xs uppercase tracking-wide">or reach me directly</span>
              <span className="flex-1 h-px bg-border" />
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <Button as="a" href="mailto:bhattaraiyeshraj@gmail.com" variant="primary">
                Email me <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
              <Button as="a" href="https://wa.me/919933671823" target="_blank" rel="noopener noreferrer" variant="secondary" magnetic={false}>
                WhatsApp me
              </Button>
            </div>
          </div>
        </m.div>
      </Container>
    </section>
  )
}

export default CtaBanner
