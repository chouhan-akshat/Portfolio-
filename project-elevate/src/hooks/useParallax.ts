import { useEffect, useRef } from 'react'
import { gsap } from '@/animations/gsap/gsapConfig'
import type { ParallaxOptions } from '@/types/motion'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export function useParallax(
  options: ParallaxOptions = {},
  enabled = true,
) {
  const { speed = 0.16, axis = 'y' } = options
  const ref = useRef<HTMLElement | null>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (!enabled || reducedMotion || !ref.current) return

    const element = ref.current
    const property = axis === 'x' ? 'x' : 'y'
    const value = axis === 'x' ? speed * 100 : speed * -100

    const tween = gsap.to(element, {
      [property]: value,
      ease: 'none',
      scrollTrigger: {
        trigger: element,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    })

    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [axis, enabled, reducedMotion, speed])

  return ref
}
