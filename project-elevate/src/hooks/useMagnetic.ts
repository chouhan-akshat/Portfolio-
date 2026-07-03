import { useCallback, useRef } from 'react'
import { gsap } from '@/animations/gsap/gsapConfig'
import { MAGNETIC } from '@/constants/motion'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export interface MagneticOptions {
  strength?: number
  maxOffset?: number
}

export function useMagnetic<T extends HTMLElement>(
  options: MagneticOptions = {},
) {
  const { strength = MAGNETIC.strength, maxOffset = MAGNETIC.maxOffset } = options
  const ref = useRef<T | null>(null)
  const reducedMotion = useReducedMotion()

  const onMouseMove = useCallback(
    (event: React.MouseEvent<T>) => {
      if (reducedMotion || !ref.current) return

      const bounds = ref.current.getBoundingClientRect()
      const x = event.clientX - bounds.left - bounds.width / 2
      const y = event.clientY - bounds.top - bounds.height / 2

      gsap.to(ref.current, {
        x: x * strength,
        y: y * strength,
        duration: 0.6,
        ease: 'power3.out',
      })
    },
    [reducedMotion, strength],
  )

  const onMouseLeave = useCallback(() => {
    if (reducedMotion || !ref.current) return

    gsap.to(ref.current, {
      x: 0,
      y: 0,
      duration: 0.8,
      ease: 'power3.out',
    })
  }, [reducedMotion])

  return {
    ref,
    handlers: {
      onMouseMove,
      onMouseLeave,
      style: { maxOffset },
    },
  }
}
