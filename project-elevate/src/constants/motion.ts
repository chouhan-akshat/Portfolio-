export const EASING = {
  outExpo: 'var(--ease-out-expo)',
  outQuart: 'var(--ease-out-quart)',
  inOutCirc: 'var(--ease-in-out-circ)',
} as const

export const DURATION = {
  instant: 0.12,
  fast: 0.24,
  base: 0.48,
  slow: 0.72,
  slower: 0.96,
  scene: 1.2,
} as const

export const STAGGER = {
  tight: 0.04,
  base: 0.08,
  relaxed: 0.12,
  scene: 0.16,
} as const

export const PARALLAX = {
  subtle: 0.08,
  base: 0.16,
  strong: 0.32,
} as const

export const MAGNETIC = {
  strength: 0.35,
  maxOffset: 24,
} as const

export const CURSOR = {
  lerp: 0.15,
  hoverLerp: 0.22,
} as const
