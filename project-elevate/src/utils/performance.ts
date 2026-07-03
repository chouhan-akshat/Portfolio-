export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function rafThrottle<T extends (...args: never[]) => void>(
  callback: T,
): T & { cancel: () => void } {
  let frame = 0

  const throttled = ((...args: Parameters<T>) => {
    if (frame) return
    frame = window.requestAnimationFrame(() => {
      frame = 0
      callback(...args)
    })
  }) as T & { cancel: () => void }

  throttled.cancel = () => {
    if (frame) {
      window.cancelAnimationFrame(frame)
      frame = 0
    }
  }

  return throttled
}

export function lerp(start: number, end: number, amount: number) {
  return start + (end - start) * amount
}

export function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max)
}

export function mapRange(
  value: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number,
) {
  if (inMax - inMin === 0) return outMin
  return ((value - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin
}
