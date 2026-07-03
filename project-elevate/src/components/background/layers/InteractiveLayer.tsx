import { useCursor } from '@/components/cursor'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export function InteractiveLayer() {
  const { state } = useCursor()
  const reducedMotion = useReducedMotion()

  if (reducedMotion) return null

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 transition-opacity duration-700"
      style={{
        background: `radial-gradient(600px circle at ${state.position.x}px ${state.position.y}px, color-mix(in srgb, var(--color-text-primary) 6%, transparent), transparent 60%)`,
      }}
    />
  )
}
