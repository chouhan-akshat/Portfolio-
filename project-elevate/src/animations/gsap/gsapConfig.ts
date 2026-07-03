import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

let registered = false

export function registerGsapPlugins() {
  if (registered || typeof window === 'undefined') return gsap

  gsap.registerPlugin(ScrollTrigger)
  registered = true

  return gsap
}

export const gsapInstance = registerGsapPlugins()

export { gsap, ScrollTrigger }
