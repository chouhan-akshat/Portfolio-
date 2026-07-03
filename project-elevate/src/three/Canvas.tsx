import { Suspense, lazy, type ReactNode } from 'react'
import { cn } from '@/lib/cn'

const LazyCanvas = lazy(() =>
  import('./CanvasRoot').then((module) => ({ default: module.CanvasRoot })),
)

export interface ThreeCanvasProps {
  children?: ReactNode
  className?: string
  fallback?: ReactNode
}

export function ThreeCanvas({
  children,
  className,
  fallback = null,
}: ThreeCanvasProps) {
  return (
    <div className={cn('pointer-events-none absolute inset-0', className)}>
      <Suspense fallback={fallback}>
        <LazyCanvas>{children}</LazyCanvas>
      </Suspense>
    </div>
  )
}
