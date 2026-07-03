import type { ReactNode } from 'react'

export interface SceneWrapperProps {
  children?: ReactNode
  background?: string
}

export function SceneWrapper({
  children,
  background = 'transparent',
}: SceneWrapperProps) {
  return (
    <>
      <color attach="background" args={[background]} />
      {children}
    </>
  )
}
