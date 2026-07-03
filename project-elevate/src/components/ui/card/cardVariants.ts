import { cva, type VariantProps } from 'class-variance-authority'

export const cardVariants = cva(
  [
    'relative overflow-hidden rounded-[var(--radius-md)]',
    'border border-[var(--color-border)] bg-[var(--color-surface)]',
    'text-[var(--color-text-primary)]',
  ],
  {
    variants: {
      variant: {
        default: '',
        elevated: 'bg-[var(--color-bg-secondary)]',
        ghost: 'border-transparent bg-transparent',
      },
      padding: {
        none: 'p-0',
        sm: 'p-scale-4',
        md: 'p-scale-6',
        lg: 'p-scale-8',
      },
      interactive: {
        true: 'transition-transform duration-[var(--duration-base)] ease-[var(--ease-out-expo)]',
        false: '',
      },
    },
    defaultVariants: {
      variant: 'default',
      padding: 'md',
      interactive: false,
    },
  },
)

export type CardVariantProps = VariantProps<typeof cardVariants>
