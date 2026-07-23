import { m } from 'motion/react'
import { cn } from '../../lib/utils/cn'
import useMagnetic from '../../lib/hooks/useMagnetic'

const variantClasses = {
  primary: 'bg-accent text-white shadow-md shadow-accent/25 hover:bg-accent-2',
  secondary: 'bg-surface text-ink border border-border hover:border-border-strong hover:bg-surface-2',
  outline: 'bg-transparent text-ink border border-border hover:bg-surface',
  ghost: 'bg-transparent text-muted hover:text-ink',
}

function Button({ as = 'a', variant = 'primary', magnetic, className, children, ...props }) {
  const isMagnetic = magnetic ?? variant === 'primary'
  const magneticProps = useMagnetic({ strength: 0.25 })
  const Component = m[as] ?? m.a

  const wrapperProps = isMagnetic
    ? {
        ref: magneticProps.ref,
        style: magneticProps.style,
        onMouseMove: magneticProps.onMouseMove,
        onMouseLeave: magneticProps.onMouseLeave,
      }
    : {}

  return (
    <Component
      className={cn(
        'inline-flex items-center justify-center gap-2 font-medium text-sm px-6 py-3 rounded-md transition-colors duration-base whitespace-nowrap',
        variantClasses[variant],
        className
      )}
      whileTap={{ scale: 0.97 }}
      {...wrapperProps}
      {...props}
    >
      {children}
    </Component>
  )
}

export default Button
