import {
  useCallback,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { CURSOR } from '@/constants/motion'
import { useAnimationFrame } from '@/hooks/useAnimationFrame'
import { useMouseTracking } from '@/hooks/useMouseTracking'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import type { CursorMode, CursorState } from '@/types/cursor'
import { lerp } from '@/utils/performance'
import { CursorContext, type CursorContextValue } from './CursorContext'

const initialState: CursorState = {
  mode: 'default',
  position: { x: 0, y: 0 },
  target: { x: 0, y: 0 },
  velocity: { x: 0, y: 0 },
  isVisible: true,
  isPressed: false,
}

export interface CursorProviderProps {
  children: ReactNode
  enabled?: boolean
}

export function CursorProvider({ children, enabled = true }: CursorProviderProps) {
  const reducedMotion = useReducedMotion()
  const isActive = enabled && !reducedMotion
  const { positionRef } = useMouseTracking(isActive)
  const [state, setState] = useState<CursorState>(initialState)
  const modeRef = useRef<CursorMode>('default')
  const labelRef = useRef<string | undefined>(undefined)

  useAnimationFrame((_time, _delta) => {
    if (!isActive) return

    const target = positionRef.current
    const smoothing = modeRef.current === 'hover' ? CURSOR.hoverLerp : CURSOR.lerp

    setState((previous) => {
      const nextX = lerp(previous.position.x, target.x, smoothing)
      const nextY = lerp(previous.position.y, target.y, smoothing)

      return {
        ...previous,
        mode: modeRef.current,
        label: labelRef.current,
        target: { x: target.x, y: target.y },
        position: { x: nextX, y: nextY },
        velocity: {
          x: nextX - previous.position.x,
          y: nextY - previous.position.y,
        },
      }
    })
  }, isActive)

  const setMode = useCallback((mode: CursorMode) => {
    modeRef.current = mode
    setState((previous) => ({ ...previous, mode }))
  }, [])

  const setLabel = useCallback((label?: string) => {
    labelRef.current = label
    setState((previous) => ({ ...previous, label }))
  }, [])

  const setVisible = useCallback((visible: boolean) => {
    setState((previous) => ({ ...previous, isVisible: visible }))
  }, [])

  const value = useMemo<CursorContextValue>(
    () => ({
      state,
      setMode,
      setLabel,
      setVisible,
    }),
    [setLabel, setMode, setVisible, state],
  )

  return <CursorContext.Provider value={value}>{children}</CursorContext.Provider>
}
