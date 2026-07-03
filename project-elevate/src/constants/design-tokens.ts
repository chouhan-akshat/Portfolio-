export const COLORS = {
  bg: 'var(--color-bg)',
  bgSecondary: 'var(--color-bg-secondary)',
  surface: 'var(--color-surface)',
  border: 'var(--color-border)',
  textPrimary: 'var(--color-text-primary)',
  textSecondary: 'var(--color-text-secondary)',
} as const

export const SPACING = {
  1: 'var(--space-1)',
  2: 'var(--space-2)',
  3: 'var(--space-3)',
  4: 'var(--space-4)',
  6: 'var(--space-6)',
  8: 'var(--space-8)',
  12: 'var(--space-12)',
  16: 'var(--space-16)',
  24: 'var(--space-24)',
  32: 'var(--space-32)',
} as const

export const SPACING_PX = {
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  6: 24,
  8: 32,
  12: 48,
  16: 64,
  24: 96,
  32: 128,
} as const

export const GRID = {
  columns: 12,
  gutter: 'var(--grid-gutter)',
  margin: 'var(--grid-margin)',
  maxWidth: 'var(--content-max)',
} as const

export const Z_INDEX = {
  background: 0,
  content: 10,
  navigation: 50,
  cursor: 100,
  overlay: 200,
} as const
