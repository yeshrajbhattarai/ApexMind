import { Code2, CalendarCheck2, ShieldCheck, Database, Sparkles } from 'lucide-react'
import { m } from 'motion/react'
import { services } from '../../data/services'
import { fadeUp, staggerContainer, viewportOnce } from '../../lib/animations/variants'
import { useRevealProps } from '../../lib/animations/useReveal'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import Card from '../ui/Card'
import Badge from '../ui/Badge'
import { cn } from '../../lib/utils/cn'

const icons = {
  Code2,
  CalendarCheck2,
  ShieldCheck,
  Database,
  Sparkles,
}

function Services() {
  const reveal = useRevealProps(staggerContainer(0.08), viewportOnce)

  return (
    <section id="services" className="py-section md:py-section-lg scroll-mt-20">
      <Container>
        <SectionHeading
          eyebrow="Services"
          title="What I build"
          subtitle="Focused on what small businesses actually need, not a generic everything-list."
          className="mb-12 md:mb-16"
        />

        <m.div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" {...reveal}>
          {services.map((service) => {
            const Icon = icons[service.icon]
            return (
              <m.div
                key={service.number}
                variants={fadeUp}
                className="h-full"
              >
                <Card variant={service.featured ? 'featured' : 'default'} className="h-full">
                  {service.featured && (
                    <Badge variant="accent" className="mb-4">
                      Core specialty
                    </Badge>
                  )}
                  <div
                    className={cn(
                      'inline-flex items-center justify-center w-11 h-11 rounded-lg mb-4',
                      service.featured ? 'bg-accent text-white' : 'bg-surface-2 text-accent'
                    )}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="text-sm font-mono text-accent/70 font-semibold">{service.number}</span>
                  <h3 className="font-display font-semibold text-lg mt-2 mb-2">{service.title}</h3>
                  <p className="text-muted text-sm leading-relaxed">{service.description}</p>
                </Card>
              </m.div>
            )
          })}
        </m.div>
      </Container>
    </section>
  )
}

export default Services
