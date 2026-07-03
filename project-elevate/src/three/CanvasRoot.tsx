import { Canvas } from '@react-three/fiber'
import type { ReactNode } from 'react'

export interface CanvasRootProps {
  children?: ReactNode
}

export function CanvasRoot({ children }: CanvasRootProps) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      }}
      camera={{ position: [0, 0, 5], fov: 45 }}
      eventSource={document.body}
      eventPrefix="client"
    >
      {children}
    </Canvas>
  )
}
