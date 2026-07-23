import { m } from 'motion/react'
import { fadeUp, viewportOnce } from '../../lib/animations/variants'
import { useRevealProps } from '../../lib/animations/useReveal'
import Container from '../ui/Container'
import Card from '../ui/Card'

function About() {
  const reveal = useRevealProps(fadeUp, viewportOnce)

  return (
    <section id="about" className="py-section md:py-section-lg scroll-mt-20">
      <Container size="narrow" className="grid md:grid-cols-[1.1fr_0.9fr] gap-12 md:gap-16 items-start">
        <m.div {...reveal}>
          <span className="text-accent text-sm font-semibold tracking-wide uppercase">About</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight mt-3 mb-6">
            Based in Gangtok, building for businesses that need it done right
          </h2>
          <div className="space-y-4 text-muted text-sm sm:text-[15px] leading-relaxed">
            <p>
              I'm Yash, a full-stack developer running ApexMind Technologies as an independent
              freelance practice. I'm currently completing my Master's in Computer Applications
              at Sikkim Manipal Institute of Technology, after a Bachelor's in Computer Applications
              from The ICFAI University, Sikkim.
            </p>
            <p>
              My background spans production travel booking systems, healthcare data platforms,
              and government-adjacent software — built through real client work and development
              internships, not just coursework. I care about shipping things that actually run
              for real users, not just things that demo well.
            </p>
            <p>
              I'm also based in Sikkim, which means I understand the local business landscape —
              and I work directly with you, with no account managers or relay between you and
              the person actually writing your code.
            </p>
          </div>
        </m.div>

        <Card className="md:mt-24">
          <p className="text-sm font-semibold text-ink mb-1">Currently</p>
          <p className="text-muted text-sm leading-relaxed">Available for new work starting immediately.</p>
        </Card>
      </Container>
    </section>
  )
}

export default About
