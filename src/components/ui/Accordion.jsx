import { ChevronDown } from 'lucide-react'
import { cn } from '../../lib/utils/cn'

function Accordion({ items }) {
  return (
    <div className="divide-y divide-border rounded-xl border border-border overflow-hidden bg-surface">
      {items.map((item) => (
        <details key={item.question} className="group open:bg-surface-2">
          <summary
            className={cn(
              'flex items-center justify-between gap-4 cursor-pointer list-none px-5 py-4 md:px-6 md:py-5',
              'font-medium text-ink marker:content-none [&::-webkit-details-marker]:hidden'
            )}
          >
            {item.question}
            <ChevronDown
              className="shrink-0 w-4 h-4 text-muted transition-transform duration-base group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <div className="px-5 pb-5 md:px-6 md:pb-6 -mt-1 text-muted text-sm leading-relaxed">{item.answer}</div>
        </details>
      ))}
    </div>
  )
}

export default Accordion
