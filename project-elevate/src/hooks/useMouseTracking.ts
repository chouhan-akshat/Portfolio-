import { useEffect, useRef, useState } from 'react'
import { rafThrottle } from '@/utils/performance'

export interface MousePosition {
  x: number
  y: number
  normalizedX: number
  normalizedY: number
}

const defaultPosition: MousePosition = {
  x: 0,
  y: 0,
  normalizedX: 0.5,
  normalizedY: 0.5,
}

export function useMouseTracking(enabled = true) {
  const [position, setPosition] = useState<MousePosition>(defaultPosition)
  const positionRef = useRef(defaultPosition)

  useEffect(() => {
    if (!enabled) return

    const update = rafThrottle((event: MouseEvent) => {
      const next = {
        x: event.clientX,
        y: event.clientY,
        normalizedX: event.clientX / window.innerWidth,
        normalizedY: event.clientY / window.innerHeight,
      }

      positionRef.current = next
      setPosition(next)
    })

    window.addEventListener('mousemove', update, { passive: true })

    return () => {
      update.cancel?.()
      window.removeEventListener('mousemove', update)
    }
  }, [enabled])

  return { position, positionRef }
}
