import { m } from 'motion/react'
import { processSteps } from '../../data/process'
import { fadeUp, staggerContainer, viewportOnce } from '../../lib/animations/variants'
import { useRevealProps } from '../../lib/animations/useReveal'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'

function Process() {
  const reveal = useRevealProps(staggerContainer(0.1), viewportOnce)

  return (
    <section id="process" className="py-section md:py-section-lg scroll-mt-20">
      <Container>
        <SectionHeading
          eyebrow="How I work"
          title="No surprises, from quote to launch"
          subtitle="Clear pricing and timelines agreed upfront — here's exactly how a project runs."
          className="mb-12 md:mb-16"
        />

        <m.div {...reveal} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4">
          {processSteps.map((step, i) => (
            <m.div key={step.number} variants={fadeUp} className="relative pr-4">
              <span className="font-display text-3xl font-bold text-accent/40">{step.number}</span>
              <h3 className="font-display font-semibold text-lg mt-3 mb-2">{step.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{step.description}</p>
              {i < processSteps.length - 1 && (
                <span className="hidden lg:block absolute top-4 right-0 w-4 h-px bg-border" />
              )}
            </m.div>
          ))}
        </m.div>
      </Container>
    </section>
  )
}

export default Process
