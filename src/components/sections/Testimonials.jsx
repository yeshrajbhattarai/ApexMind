import { Quote } from 'lucide-react'
import { m } from 'motion/react'
import { testimonials } from '../../data/testimonials'
import { fadeUp, staggerContainer, viewportOnce } from '../../lib/animations/variants'
import { useRevealProps } from '../../lib/animations/useReveal'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'

function Testimonials() {
  const reveal = useRevealProps(staggerContainer(0.1), viewportOnce)
  const hasRealTestimonials = testimonials.some((t) => !t.isPlaceholder)

  return (
    <section id="testimonials" className="py-section md:py-section-lg scroll-mt-20">
      <Container>
        <SectionHeading
          eyebrow="Client feedback"
          title={hasRealTestimonials ? 'What clients say' : 'Client testimonials, coming soon'}
          subtitle={
            hasRealTestimonials
              ? 'Direct feedback from people I\'ve built for.'
              : 'This section fills in with real client quotes as current projects wrap — no filler quotes in the meantime.'
          }
          className="mb-12 md:mb-16"
        />

        <m.div {...reveal} className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, i) =>
            testimonial.isPlaceholder ? (
              <m.div
                key={i}
                variants={fadeUp}
                className="rounded-xl border border-dashed border-border p-6 flex flex-col items-start gap-3 text-muted-2"
              >
                <Quote className="w-6 h-6" aria-hidden="true" />
                <p className="text-sm leading-relaxed">Reserved for a client quote once this project wraps.</p>
              </m.div>
            ) : (
              <m.div key={testimonial.name} variants={fadeUp} className="rounded-xl border border-border bg-surface p-6">
                <Quote className="w-6 h-6 text-accent mb-3" aria-hidden="true" />
                <p className="text-sm text-ink leading-relaxed mb-5">&ldquo;{testimonial.quote}&rdquo;</p>
                <p className="text-sm font-semibold text-ink">{testimonial.name}</p>
                <p className="text-xs text-muted">
                  {testimonial.role} · {testimonial.company}
                </p>
              </m.div>
            )
          )}
        </m.div>
      </Container>
    </section>
  )
}

export default Testimonials
