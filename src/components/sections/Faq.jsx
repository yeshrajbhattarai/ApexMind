import { m } from 'motion/react'
import { faqItems } from '../../data/faq'
import { fadeUp, viewportOnce } from '../../lib/animations/variants'
import { useRevealProps } from '../../lib/animations/useReveal'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import Accordion from '../ui/Accordion'

function Faq() {
  const reveal = useRevealProps(fadeUp, viewportOnce)

  return (
    <section id="faq" className="py-section md:py-section-lg scroll-mt-20">
      <Container size="narrow">
        <SectionHeading
          eyebrow="FAQ"
          title="Questions worth answering upfront"
          align="center"
          className="mb-12 md:mb-16"
        />

        <m.div {...reveal}>
          <Accordion items={faqItems} />
        </m.div>
      </Container>
    </section>
  )
}

export default Faq
