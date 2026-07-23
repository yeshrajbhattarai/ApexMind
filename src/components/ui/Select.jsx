import { cn } from '../../lib/utils/cn'

function Select({ label, id, className, children, ...props }) {
  return (
    <div>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <select
        id={id}
        className={cn(
          'w-full bg-white/5 border border-border rounded-md px-4 py-3 text-ink text-sm focus:outline-none focus:border-accent transition-colors duration-base',
          className
        )}
        {...props}
      >
        {children}
      </select>
    </div>
  )
}

export default Select
