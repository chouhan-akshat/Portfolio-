import { motion } from 'framer-motion'
import { motionVariants } from '@/animations/framer/variants'
import { SPACING } from '@/constants/design-tokens'

const colorTokens = [
  { name: 'Background', variable: '--color-bg' },
  { name: 'Secondary', variable: '--color-bg-secondary' },
  { name: 'Surface', variable: '--color-surface' },
  { name: 'Border', variable: '--color-border' },
  { name: 'Primary Text', variable: '--color-text-primary' },
  { name: 'Secondary Text', variable: '--color-text-secondary' },
] as const

const foundationChecks = [
  'Design tokens',
  'Typography scale',
  'Motion utilities',
  'Cursor architecture',
  'Lenis scroll',
  'GSAP + ScrollTrigger',
  'Three.js wrappers',
  'Background engine',
] as const

export function FoundationScene() {
  return (
    <main className="relative z-[var(--z-content)] min-h-[200dvh]">
      <div className="grid-shell section-gap">
        <motion.div
          className="editorial-grid items-start"
          initial="hidden"
          animate="visible"
          variants={motionVariants.page}
        >
          <div className="col-span-12 lg:col-span-8">
            <motion.p
              variants={motionVariants.small}
              className="text-label text-[var(--color-text-secondary)]"
            >
              Sprint 1 / Foundation
            </motion.p>
            <motion.h1
              variants={motionVariants.hero}
              className="text-display-lg mt-scale-6 text-balance text-[var(--color-text-primary)]"
            >
              Project Elevate
            </motion.h1>
            <motion.p
              variants={motionVariants.medium}
              className="text-body-lg mt-scale-8 max-w-2xl text-pretty text-[var(--color-text-secondary)]"
            >
              Production-ready infrastructure for a premium interactive experience.
              Systems are wired — scenes come next.
            </motion.p>
          </div>

          <motion.aside
            variants={motionVariants.large}
            className="col-span-12 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-scale-8 lg:col-span-4"
          >
            <p className="text-label text-[var(--color-text-secondary)]">
              Foundation status
            </p>
            <ul className="mt-scale-6 space-y-scale-3">
              {foundationChecks.map((item) => (
                <li
                  key={item}
                  className="flex items-center justify-between border-b border-[var(--color-border)] pb-scale-3 text-body-sm text-[var(--color-text-primary)] last:border-b-0"
                >
                  <span>{item}</span>
                  <span className="text-label text-[var(--color-text-secondary)]">
                    Ready
                  </span>
                </li>
              ))}
            </ul>
          </motion.aside>

          <motion.div
            variants={motionVariants.stagger}
            className="col-span-12 mt-scale-16 grid gap-scale-4 md:grid-cols-2 xl:grid-cols-4"
          >
            {colorTokens.map(({ name, variable }) => (
              <motion.div
                key={variable}
                variants={motionVariants.small}
                className="rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-scale-4"
              >
                <div
                  className="mb-scale-4 aspect-[4/3] rounded-[var(--radius-sm)] border border-[var(--color-border)]"
                  style={{ backgroundColor: `var(${variable})` }}
                />
                <p className="text-label text-[var(--color-text-secondary)]">{name}</p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            variants={motionVariants.medium}
            className="col-span-12 mt-scale-16 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-scale-8"
          >
            <p className="text-label text-[var(--color-text-secondary)]">
              Spacing scale
            </p>
            <div className="mt-scale-8 flex flex-wrap items-end gap-scale-4">
              {Object.entries(SPACING).map(([token, value]) => (
                <div key={token} className="flex flex-col items-center gap-scale-2">
                  <div
                    className="w-3 bg-[var(--color-text-primary)]"
                    style={{ height: value }}
                  />
                  <span className="text-label text-[var(--color-text-secondary)]">
                    {token}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </main>
  )
}
