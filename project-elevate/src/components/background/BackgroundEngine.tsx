import { lazy, Suspense } from 'react'
import type { BackgroundConfig } from '@/types/background'
import { cn } from '@/lib/cn'

const NoiseLayer = lazy(() =>
  import('./layers/NoiseLayer').then((module) => ({ default: module.NoiseLayer })),
)
const GridLayer = lazy(() =>
  import('./layers/GridLayer').then((module) => ({ default: module.GridLayer })),
)
const ParticlesLayer = lazy(() =>
  import('./layers/ParticlesLayer').then((module) => ({
    default: module.ParticlesLayer,
  })),
)
const GradientLightLayer = lazy(() =>
  import('./layers/GradientLightLayer').then((module) => ({
    default: module.GradientLightLayer,
  })),
)
const InteractiveLayer = lazy(() =>
  import('./layers/InteractiveLayer').then((module) => ({
    default: module.InteractiveLayer,
  })),
)

const defaultConfig: BackgroundConfig = {
  noise: true,
  gradientLight: true,
}

export interface BackgroundEngineProps {
  config?: BackgroundConfig
  className?: string
}

export function BackgroundEngine({
  config = defaultConfig,
  className,
}: BackgroundEngineProps) {
  return (
    <div
      aria-hidden
      className={cn(
        'pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[var(--color-bg)]',
        className,
      )}
    >
      <Suspense fallback={null}>
        {config.gradientLight ? <GradientLightLayer /> : null}
        {config.grid ? <GridLayer /> : null}
        {config.particles ? <ParticlesLayer /> : null}
        {config.noise ? <NoiseLayer /> : null}
        {config.interactive ? <InteractiveLayer /> : null}
      </Suspense>
    </div>
  )
}
