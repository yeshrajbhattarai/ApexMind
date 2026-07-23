import { m } from 'motion/react'
import { cn } from '../../lib/utils/cn'
import { fadeUp, viewportOnce } from '../../lib/animations/variants'
import { useRevealProps } from '../../lib/animations/useReveal'

function SectionHeading({ eyebrow, title, subtitle, align = 'left', id, className }) {
  const headingId = id ?? `${eyebrow ?? title}-heading`.toLowerCase().replace(/\s+/g, '-')
  const reveal = useRevealProps(fadeUp, viewportOnce)

  return (
    <m.div className={cn('max-w-2xl', align === 'center' && 'mx-auto text-center', className)} {...reveal}>
      {eyebrow && <span className="text-accent text-sm font-semibold tracking-wide uppercase">{eyebrow}</span>}
      <h2 id={headingId} className="font-display text-3xl md:text-4xl font-bold tracking-tight mt-3">
        {title}
      </h2>
      {subtitle && <p className="mt-4 text-muted text-lg">{subtitle}</p>}
    </m.div>
  )
}

export default SectionHeading
