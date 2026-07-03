import { gsap } from './gsapConfig'
import { DURATION, STAGGER } from '@/constants/motion'
import type { RevealOptions } from '@/types/motion'
import { prefersReducedMotion } from '@/utils/performance'

type TweenTarget = gsap.TweenTarget

const reduced = () => prefersReducedMotion()

export const fadeIn = (target: TweenTarget, duration = DURATION.base) =>
  gsap.fromTo(
    target,
    { autoAlpha: 0 },
    {
      autoAlpha: 1,
      duration: reduced() ? 0 : duration,
      ease: 'power2.out',
    },
  )

export const fadeOut = (target: TweenTarget, duration = DURATION.fast) =>
  gsap.to(target, {
    autoAlpha: 0,
    duration: reduced() ? 0 : duration,
    ease: 'power2.in',
  })

export const blurIn = (target: TweenTarget, blur = 16, duration = DURATION.slow) =>
  gsap.fromTo(
    target,
    { autoAlpha: 0, filter: `blur(${blur}px)` },
    {
      autoAlpha: 1,
      filter: 'blur(0px)',
      duration: reduced() ? 0 : duration,
      ease: 'power3.out',
    },
  )

export const scaleIn = (
  target: TweenTarget,
  scale = 0.92,
  duration = DURATION.base,
) =>
  gsap.fromTo(
    target,
    { autoAlpha: 0, scale },
    {
      autoAlpha: 1,
      scale: 1,
      duration: reduced() ? 0 : duration,
      ease: 'power3.out',
    },
  )

export const revealUp = (target: TweenTarget, options: RevealOptions = {}) => {
  const { y = 48, blur = 0, duration = DURATION.slow, delay = 0 } = options

  return gsap.fromTo(
    target,
    {
      autoAlpha: 0,
      y,
      filter: blur ? `blur(${blur}px)` : 'blur(0px)',
    },
    {
      autoAlpha: 1,
      y: 0,
      filter: 'blur(0px)',
      duration: reduced() ? 0 : duration,
      delay,
      ease: 'power3.out',
    },
  )
}

export const maskReveal = (
  target: TweenTarget,
  axis: 'x' | 'y' = 'y',
  duration = DURATION.slower,
) => {
  const from =
    axis === 'y' ? 'inset(100% 0% 0% 0%)' : 'inset(0% 100% 0% 0%)'
  const to = 'inset(0% 0% 0% 0%)'

  return gsap.fromTo(
    target,
    { clipPath: from },
    {
      clipPath: to,
      duration: reduced() ? 0 : duration,
      ease: 'power4.out',
    },
  )
}

export const staggerReveal = (
  targets: TweenTarget,
  options: RevealOptions = {},
) => {
  const { y = 32, duration = DURATION.base, delay = 0 } = options

  return gsap.fromTo(
    targets,
    { autoAlpha: 0, y },
    {
      autoAlpha: 1,
      y: 0,
      duration: reduced() ? 0 : duration,
      delay,
      stagger: STAGGER.base,
      ease: 'power3.out',
    },
  )
}

export const parallaxScroll = (
  target: TweenTarget,
  amount = 100,
  axis: 'x' | 'y' = 'y',
) => {
  const property = axis === 'x' ? 'x' : 'y'

  return gsap.to(target, {
    [property]: amount,
    ease: 'none',
    scrollTrigger: {
      trigger: target as Element,
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
    },
  })
}

export const perspectiveIn = (
  target: TweenTarget,
  rotateX = 12,
  duration = DURATION.slow,
) =>
  gsap.fromTo(
    target,
    {
      autoAlpha: 0,
      rotateX,
      transformPerspective: 1200,
      transformOrigin: 'center top',
    },
    {
      autoAlpha: 1,
      rotateX: 0,
      duration: reduced() ? 0 : duration,
      ease: 'power3.out',
    },
  )

export const hoverLift = (target: TweenTarget, y = -4) => {
  const enter = () =>
    gsap.to(target, { y, duration: DURATION.fast, ease: 'power2.out' })
  const leave = () =>
    gsap.to(target, { y: 0, duration: DURATION.base, ease: 'power3.out' })

  return { enter, leave }
}

export const magneticTo = (
  target: TweenTarget,
  x: number,
  y: number,
  strength = 0.35,
) =>
  gsap.to(target, {
    x: x * strength,
    y: y * strength,
    duration: DURATION.base,
    ease: 'power3.out',
  })

export const resetMagnetic = (target: TweenTarget) =>
  gsap.to(target, {
    x: 0,
    y: 0,
    duration: DURATION.slow,
    ease: 'power3.out',
  })
