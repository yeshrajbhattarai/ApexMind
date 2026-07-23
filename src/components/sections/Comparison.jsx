import { Check, X } from 'lucide-react'
import { m } from 'motion/react'
import { comparisonRows } from '../../data/comparison'
import { fadeUp, viewportOnce } from '../../lib/animations/variants'
import { useRevealProps } from '../../lib/animations/useReveal'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'

function CheckIcon() {
  return (
    <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-accent text-white shrink-0">
      <Check className="w-3.5 h-3.5" strokeWidth={3} aria-hidden="true" />
    </span>
  )
}

function CrossIcon() {
  return (
    <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-surface-2 text-muted shrink-0">
      <X className="w-3 h-3" strokeWidth={3} aria-hidden="true" />
    </span>
  )
}

function Comparison() {
  const reveal = useRevealProps(fadeUp, viewportOnce)

  return (
    <section className="py-section md:py-section-lg">
      <Container size="narrow">
        <SectionHeading
          eyebrow="The difference"
          title="Why ApexMind, not a template builder"
          align="center"
          className="mb-12 md:mb-16"
        />

        <m.div {...reveal} className="hidden sm:block rounded-xl border border-border overflow-hidden">
          <div className="grid grid-cols-3 bg-surface text-sm font-semibold">
            <div className="p-4 md:p-5">Features</div>
            <div className="p-4 md:p-5 text-center text-muted">Generic Builders</div>
            <div className="p-4 md:p-5 text-center bg-accent/10 text-accent">ApexMind</div>
          </div>

          {comparisonRows.map((row, i) => (
            <div
              key={row.feature}
              className={`grid grid-cols-3 items-center ${i !== comparisonRows.length - 1 ? 'border-b border-border' : ''}`}
            >
              <div className="p-4 md:p-5 text-sm md:text-[15px] text-ink font-medium">{row.feature}</div>
              <div className="p-4 md:p-5 flex justify-center">
                <CrossIcon />
              </div>
              <div className="p-4 md:p-5 flex justify-center bg-accent/5">
                <CheckIcon />
              </div>
            </div>
          ))}
        </m.div>

        <m.div {...reveal} className="sm:hidden space-y-3">
          {comparisonRows.map((row) => (
            <div key={row.feature} className="rounded-lg border border-border p-4 flex items-center justify-between gap-3">
              <p className="text-sm font-medium text-ink">{row.feature}</p>
              <CheckIcon />
            </div>
          ))}
          <p className="text-center text-xs text-muted pt-2">Every item above — included with ApexMind.</p>
        </m.div>
      </Container>
    </section>
  )
}

export default Comparison
