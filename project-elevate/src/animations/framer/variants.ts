import type { Transition, Variants } from 'framer-motion'
import { DURATION, STAGGER } from '@/constants/motion'

const transition = (duration: number = DURATION.base): Transition => ({
  duration,
  ease: [0.16, 1, 0.3, 1],
})

export const motionVariants = {
  small: {
    hidden: { opacity: 0, y: 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: transition(DURATION.fast),
    },
    exit: {
      opacity: 0,
      y: -8,
      transition: transition(DURATION.instant),
    },
  } satisfies Variants,

  medium: {
    hidden: { opacity: 0, y: 24, filter: 'blur(8px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: transition(DURATION.base),
    },
    exit: {
      opacity: 0,
      y: -12,
      filter: 'blur(4px)',
      transition: transition(DURATION.fast),
    },
  } satisfies Variants,

  large: {
    hidden: { opacity: 0, y: 48, scale: 0.98 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: transition(DURATION.slow),
    },
    exit: {
      opacity: 0,
      y: 24,
      scale: 0.98,
      transition: transition(DURATION.base),
    },
  } satisfies Variants,

  page: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        ...transition(DURATION.base),
        when: 'beforeChildren',
        staggerChildren: STAGGER.base,
      },
    },
    exit: {
      opacity: 0,
      transition: transition(DURATION.fast),
    },
  } satisfies Variants,

  hero: {
    hidden: { opacity: 0, y: 64, scale: 0.96 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        ...transition(DURATION.scene),
        when: 'beforeChildren',
        staggerChildren: STAGGER.relaxed,
      },
    },
    exit: {
      opacity: 0,
      y: -32,
      transition: transition(DURATION.slow),
    },
  } satisfies Variants,

  stagger: {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: STAGGER.base,
        delayChildren: STAGGER.tight,
      },
    },
    exit: {
      transition: {
        staggerChildren: STAGGER.tight,
        staggerDirection: -1,
      },
    },
  } satisfies Variants,

  exit: {
    hidden: { opacity: 1 },
    visible: { opacity: 1 },
    exit: {
      opacity: 0,
      y: -16,
      transition: transition(DURATION.base),
    },
  } satisfies Variants,
} as const

export type MotionVariantKey = keyof typeof motionVariants
