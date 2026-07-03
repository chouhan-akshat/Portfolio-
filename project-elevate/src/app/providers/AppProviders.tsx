import { useEffect, type ReactNode } from 'react'
import { registerGsapPlugins, gsap } from '@/animations/gsap/gsapConfig'
import { ScrollTrigger } from '@/animations'
import { BackgroundEngine } from '@/components/background'
import { CursorProvider } from '@/components/cursor'
import { NavigationProvider } from '@/components/layout/navigation'
import { useLenis } from '@/hooks/useLenis'

export interface AppProvidersProps {
  children: ReactNode
}

export function AppProviders({ children }: AppProvidersProps) {
  const lenisRef = useLenis({ enabled: true })

  useEffect(() => {
    registerGsapPlugins()

    const lenis = lenisRef.current
    if (!lenis) return

    const onScroll = () => ScrollTrigger.update()
    lenis.on('scroll', onScroll)

    const ticker = (time: number) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(ticker)
    gsap.ticker.lagSmoothing(0)

    return () => {
      lenis.off('scroll', onScroll)
      gsap.ticker.remove(ticker)
    }
  }, [lenisRef])

  return (
    <CursorProvider>
      <NavigationProvider items={[]}>
        <BackgroundEngine
          config={{
            noise: true,
            gradientLight: true,
            interactive: true,
          }}
        />
        {children}
      </NavigationProvider>
    </CursorProvider>
  )
}
