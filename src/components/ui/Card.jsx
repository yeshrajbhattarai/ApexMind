import { cn } from '../../lib/utils/cn'

const variantClasses = {
  default: 'bg-surface border border-border hover:border-border-strong hover:shadow-lg',
  featured: 'bg-surface border-2 border-accent shadow-lg shadow-accent/10',
  paper: 'bg-paper text-paper-ink border border-paper-border',
  flat: 'bg-transparent border border-border',
}

function Card({ variant = 'default', className, children, ...props }) {
  return (
    <div
      className={cn('rounded-xl p-6 transition-all duration-base', variantClasses[variant], className)}
      {...props}
    >
      {children}
    </div>
  )
}

export default Card
