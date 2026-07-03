import { createContext } from 'react'
import type { CursorMode, CursorState } from '@/types/cursor'

export interface CursorContextValue {
  state: CursorState
  setMode: (mode: CursorMode) => void
  setLabel: (label?: string) => void
  setVisible: (visible: boolean) => void
}

export const CursorContext = createContext<CursorContextValue | null>(null)
