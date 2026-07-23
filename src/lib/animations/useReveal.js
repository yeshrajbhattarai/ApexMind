import { useContext } from 'react'
import { ReducedMotionContext } from './reducedMotionContext'

export function useReducedMotion() {
  return useContext(ReducedMotionContext)
}

/**
 * Spreads onto a motion.* element to apply a scroll-triggered variant,
 * collapsing to a no-op when the user prefers reduced motion.
 */
export function useRevealProps(variants, viewport) {
  const reduced = useReducedMotion()
  if (reduced) return { initial: false, animate: 'visible', variants: {} }
  return { initial: 'hidden', whileInView: 'visible', viewport, variants }
}
