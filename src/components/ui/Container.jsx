import { cn } from '../../lib/utils/cn'

function Container({ size = 'default', className, children, ...props }) {
  const maxWidth = size === 'narrow' ? 'max-w-4xl' : size === 'wide' ? 'max-w-7xl' : 'max-w-6xl'

  return (
    <div className={cn(maxWidth, 'mx-auto px-6', className)} {...props}>
      {children}
    </div>
  )
}

export default Container
