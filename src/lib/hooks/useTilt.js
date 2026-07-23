import { useRef } from 'react'
import { useMotionValue, useSpring, useTransform } from 'motion/react'

function useTilt({ max = 10, scale = 1.02 } = {}) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [max, -max]), { stiffness: 300, damping: 30 })
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-max, max]), { stiffness: 300, damping: 30 })
  const springScale = useSpring(1, { stiffness: 300, damping: 30 })

  function handleMouseMove(e) {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    x.set((e.clientX - rect.left) / rect.width - 0.5)
    y.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  function handleMouseEnter() {
    springScale.set(scale)
  }

  function handleMouseLeave() {
    x.set(0)
    y.set(0)
    springScale.set(1)
  }

  return {
    ref,
    style: { rotateX, rotateY, scale: springScale, transformPerspective: 800 },
    onMouseMove: handleMouseMove,
    onMouseEnter: handleMouseEnter,
    onMouseLeave: handleMouseLeave,
  }
}

export default useTilt
