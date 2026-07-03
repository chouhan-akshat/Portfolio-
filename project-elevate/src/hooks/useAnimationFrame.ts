import { useEffect, useRef } from 'react'

type FrameCallback = (time: number, delta: number) => void

export function useAnimationFrame(callback: FrameCallback, enabled = true) {
  const callbackRef = useRef(callback)
  const frameRef = useRef<number>(0)
  const previousRef = useRef<number>(0)

  useEffect(() => {
    callbackRef.current = callback
  }, [callback])

  useEffect(() => {
    if (!enabled) return

    previousRef.current = performance.now()

    const loop = (time: number) => {
      const delta = time - previousRef.current
      previousRef.current = time
      callbackRef.current(time, delta)
      frameRef.current = requestAnimationFrame(loop)
    }

    frameRef.current = requestAnimationFrame(loop)

    return () => cancelAnimationFrame(frameRef.current)
  }, [enabled])
}
