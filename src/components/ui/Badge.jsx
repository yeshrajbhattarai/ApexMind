import { cn } from '../../lib/utils/cn'

const variantClasses = {
  neutral: 'bg-surface-2 text-muted',
  accent: 'bg-accent/15 text-accent-2',
  outline: 'border border-border text-muted',
  status: 'bg-status/10 text-status',
}

function Badge({ variant = 'neutral', className, children, ...props }) {
  return (
    <span
      className={cn('inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full', variantClasses[variant], className)}
      {...props}
    >
      {children}
    </span>
  )
}

export default Badge
