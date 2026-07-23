import { LazyMotion, domAnimation } from 'motion/react'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion'
import { ReducedMotionContext } from './reducedMotionContext'

export function MotionProvider({ children }) {
  const reduced = usePrefersReducedMotion()

  return (
    <ReducedMotionContext.Provider value={reduced}>
      <LazyMotion features={domAnimation} strict>
        {children}
      </LazyMotion>
    </ReducedMotionContext.Provider>
  )
}
