import { useState } from 'react'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { AnimatePresence, m } from 'motion/react'
import { featuredProject, otherProjects } from '../../data/projects'
import { fadeUp, staggerContainer, viewportOnce } from '../../lib/animations/variants'
import { useRevealProps } from '../../lib/animations/useReveal'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import Card from '../ui/Card'
import Badge from '../ui/Badge'
import { cn } from '../../lib/utils/cn'

function CaseStudyDetails({ project }) {
  const rows = [
    { label: 'Problem', value: project.problem },
    { label: 'My role', value: project.role },
    { label: 'Architecture', value: project.architecture },
    { label: 'Challenges', value: project.challenges },
    { label: 'Results', value: project.results },
  ]

  return (
    <div className="grid sm:grid-cols-2 gap-6 pt-6 mt-2 border-t border-border">
      {rows.map((row) => (
        <div key={row.label}>
          <p className="text-xs font-semibold uppercase tracking-wide text-accent mb-1.5">{row.label}</p>
          <p className="text-muted text-sm leading-relaxed">{row.value}</p>
        </div>
      ))}
    </div>
  )
}

function ProjectCard({ project, featured }) {
  const [open, setOpen] = useState(false)

  return (
    <Card variant={featured ? 'featured' : 'default'} className={featured ? 'p-8 md:p-10' : ''}>
      <div className="flex items-center gap-2 mb-4">
        {project.status === 'live' && (
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-status opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-status" />
          </span>
        )}
        <span className="text-xs font-medium text-muted uppercase tracking-wide">{project.tag}</span>
      </div>

      <h3 className={cn('font-display font-bold mb-3', featured ? 'text-2xl md:text-3xl' : 'text-xl')}>
        {project.name}
      </h3>
      <p className="text-muted text-sm sm:text-[15px] leading-relaxed max-w-2xl mb-5">{project.summary}</p>

      <div className="flex flex-wrap gap-2 mb-6">
        {project.stack.map((tech) => (
          <Badge key={tech} variant="neutral">
            {tech}
          </Badge>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-5">
        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-accent font-medium text-sm hover:text-accent-2 transition-colors duration-base"
          >
            {project.linkLabel} <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        )}
        <button
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex items-center gap-1.5 text-ink font-medium text-sm hover:text-accent transition-colors duration-base"
          aria-expanded={open}
        >
          {open ? 'Hide case study' : 'View case study'}
          <ChevronDown className={cn('w-4 h-4 transition-transform duration-base', open && 'rotate-180')} aria-hidden="true" />
        </button>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <m.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <CaseStudyDetails project={project} />
          </m.div>
        )}
      </AnimatePresence>
    </Card>
  )
}

function Work() {
  const reveal = useRevealProps(staggerContainer(0.1), viewportOnce)

  return (
    <section id="work" className="py-section md:py-section-lg scroll-mt-20">
      <Container>
        <SectionHeading
          eyebrow="Featured Work"
          title="Real projects, real businesses"
          subtitle="Not concept mockups — things that are actually live or actually shipped."
          className="mb-12 md:mb-16"
        />

        <m.div {...reveal} className="space-y-6">
          <m.div variants={fadeUp}>
            <ProjectCard project={featuredProject} featured />
          </m.div>
          <div className="grid md:grid-cols-2 gap-6">
            {otherProjects.map((project) => (
              <m.div key={project.name} variants={fadeUp}>
                <ProjectCard project={project} />
              </m.div>
            ))}
          </div>
        </m.div>
      </Container>
    </section>
  )
}

export default Work
