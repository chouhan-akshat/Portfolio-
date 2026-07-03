export type MotionVariantName =
  | 'small'
  | 'medium'
  | 'large'
  | 'page'
  | 'hero'
  | 'stagger'
  | 'exit'

export type AnimationPreset =
  | 'fade'
  | 'blur'
  | 'scale'
  | 'reveal'
  | 'mask'
  | 'stagger'
  | 'parallax'
  | 'perspective'
  | 'hover'
  | 'magnetic'

export interface RevealOptions {
  y?: number
  blur?: number
  duration?: number
  delay?: number
}

export interface ParallaxOptions {
  speed?: number
  axis?: 'x' | 'y'
}
