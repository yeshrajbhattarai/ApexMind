import { useEffect, useState } from 'react'
import usePrefersReducedMotion from './usePrefersReducedMotion'

function useCanRender3D() {
  const reducedMotion = usePrefersReducedMotion()
  const [isWideViewport, setIsWideViewport] = useState(
    typeof window === 'undefined' ? true : window.innerWidth >= 768
  )

  useEffect(() => {
    function check() {
      setIsWideViewport(window.innerWidth >= 768)
    }
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  const lowEndDevice =
    typeof navigator !== 'undefined' && !!navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2

  return !reducedMotion && isWideViewport && !lowEndDevice
}

export default useCanRender3D
