import { cn } from '../../lib/utils/cn'

function Textarea({ label, id, className, ...props }) {
  return (
    <div>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <textarea
        id={id}
        className={cn(
          'w-full bg-white/5 border border-border rounded-md px-4 py-3 text-ink placeholder:text-muted-2 text-sm focus:outline-none focus:border-accent transition-colors duration-base resize-none',
          className
        )}
        {...props}
      />
    </div>
  )
}

export default Textarea
