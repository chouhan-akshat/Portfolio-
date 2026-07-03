import type { ReactNode } from 'react'

export interface LightingWrapperProps {
  children?: ReactNode
  ambientIntensity?: number
  directionalIntensity?: number
}

export function LightingWrapper({
  children,
  ambientIntensity = 0.4,
  directionalIntensity = 1,
}: LightingWrapperProps) {
  return (
    <>
      <ambientLight intensity={ambientIntensity} />
      <directionalLight intensity={directionalIntensity} position={[4, 6, 8]} />
      {children}
    </>
  )
}
