export type CursorMode = 'default' | 'hover' | 'press' | 'text' | 'hidden'

export interface CursorPosition {
  x: number
  y: number
}

export interface CursorState {
  mode: CursorMode
  position: CursorPosition
  target: CursorPosition
  velocity: CursorPosition
  isVisible: boolean
  isPressed: boolean
  label?: string
}
