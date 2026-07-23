import { m } from 'motion/react'
import { experience } from '../../data/experience'
import { fadeUp, staggerContainer, viewportOnce } from '../../lib/animations/variants'
import { useRevealProps } from '../../lib/animations/useReveal'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import Badge from '../ui/Badge'

function Timeline() {
  const reveal = useRevealProps(staggerContainer(0.1), viewportOnce)

  return (
    <section id="experience" className="py-section md:py-section-lg scroll-mt-20">
      <Container>
        <SectionHeading
          eyebrow="Experience"
          title="How I got here"
          subtitle="Education and real client work, in the order it happened."
          className="mb-12 md:mb-16"
        />

        <m.ol {...reveal} className="relative border-l border-border pl-8 space-y-10 max-w-3xl">
          {experience.map((item) => (
            <m.li key={item.title} variants={fadeUp} className="relative">
              <span className="absolute -left-[2.28rem] top-1 w-3 h-3 rounded-full bg-accent ring-4 ring-bg" />
              <Badge variant="accent" className="mb-2">
                {item.status}
              </Badge>
              <h3 className="font-display font-semibold text-lg">{item.title}</h3>
              <p className="text-sm text-muted-2 mt-0.5">{item.org}</p>
              <p className="text-muted text-sm leading-relaxed mt-2 max-w-xl">{item.description}</p>
            </m.li>
          ))}
        </m.ol>
      </Container>
    </section>
  )
}

export default Timeline
