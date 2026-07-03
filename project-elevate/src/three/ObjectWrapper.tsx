import { useFrame } from '@react-three/fiber'
import { useRef, type ReactNode } from 'react'
import type { Group } from 'three'

export interface ObjectWrapperProps {
  children?: ReactNode
  autoRotate?: boolean
  rotationSpeed?: number
}

export function ObjectWrapper({
  children,
  autoRotate = false,
  rotationSpeed = 0.15,
}: ObjectWrapperProps) {
  const groupRef = useRef<Group>(null)

  useFrame((_, delta) => {
    if (!autoRotate || !groupRef.current) return
    groupRef.current.rotation.y += delta * rotationSpeed
  })

  return <group ref={groupRef}>{children}</group>
}
