import { m } from 'motion/react'
import { whyChoosePoints } from '../../data/whyChoose'
import { fadeUp, staggerContainer, viewportOnce } from '../../lib/animations/variants'
import { useRevealProps } from '../../lib/animations/useReveal'
import Container from '../ui/Container'
import Card from '../ui/Card'

function WhyChoose() {
  const headingReveal = useRevealProps(fadeUp, viewportOnce)
  const listReveal = useRevealProps(staggerContainer(0.1), viewportOnce)

  return (
    <section className="py-section md:py-section-lg bg-surface">
      <Container className="grid md:grid-cols-2 gap-12 items-center">
        <m.div {...headingReveal}>
          <span className="text-accent text-sm font-semibold tracking-wide uppercase">Why work with me</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight mt-3 mb-5">
            One developer, full accountability
          </h2>
          <p className="text-muted leading-relaxed">
            I'm a freelance full-stack developer, not an agency pretending to be one. That means
            every decision on your project goes through one person who's personally accountable
            for it shipping correctly.
          </p>
        </m.div>

        <m.div {...listReveal} className="space-y-4">
          {whyChoosePoints.map((point) => (
            <m.div key={point.title} variants={fadeUp}>
              <Card variant="flat" className="hover:border-border-strong">
                <h3 className="font-display font-semibold text-lg mb-1.5">{point.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{point.description}</p>
              </Card>
            </m.div>
          ))}
        </m.div>
      </Container>
    </section>
  )
}

export default WhyChoose
