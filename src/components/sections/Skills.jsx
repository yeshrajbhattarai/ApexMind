import { Layout, Server, Database, Cloud, BrainCircuit, Wrench } from 'lucide-react'
import { m } from 'motion/react'
import { skillCategories } from '../../data/skills'
import { fadeUp, staggerContainer, viewportOnce } from '../../lib/animations/variants'
import { useRevealProps } from '../../lib/animations/useReveal'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import Card from '../ui/Card'
import Badge from '../ui/Badge'

const icons = { Layout, Server, Database, Cloud, BrainCircuit, Wrench }

function Skills() {
  const reveal = useRevealProps(staggerContainer(0.08), viewportOnce)

  return (
    <section id="skills" className="py-section md:py-section-lg scroll-mt-20">
      <Container>
        <SectionHeading
          eyebrow="Skills"
          title="The stack I build with"
          subtitle="Tools I reach for by default, chosen because they hold up in production — not because they're trending."
          className="mb-12 md:mb-16"
        />

        <m.div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6" {...reveal}>
          {skillCategories.map((group) => {
            const Icon = icons[group.icon]
            return (
              <m.div key={group.category} variants={fadeUp}>
                <Card className="h-full hover:-translate-y-1">
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-surface-2 text-accent mb-4">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display font-semibold text-lg mb-3">{group.category}</h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <Badge key={item} variant="neutral">
                        {item}
                      </Badge>
                    ))}
                  </div>
                </Card>
              </m.div>
            )
          })}
        </m.div>
      </Container>
    </section>
  )
}

export default Skills
