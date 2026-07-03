export type BackgroundLayerType =
  | 'noise'
  | 'grid'
  | 'particles'
  | 'gradientLight'
  | 'interactive'

export interface BackgroundConfig {
  noise?: boolean
  grid?: boolean
  particles?: boolean
  gradientLight?: boolean
  interactive?: boolean
}
