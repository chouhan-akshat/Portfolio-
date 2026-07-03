import { cva, type VariantProps } from 'class-variance-authority'

export const buttonVariants = cva(
  [
    'inline-flex items-center justify-center gap-scale-2',
    'font-body text-body-sm',
    'rounded-[var(--radius-sm)]',
    'transition-transform duration-[var(--duration-fast)] ease-[var(--ease-out-expo)]',
    'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2',
    'disabled:pointer-events-none disabled:opacity-40',
    'gpu-transform',
  ],
  {
    variants: {
      variant: {
        primary: 'bg-[var(--color-surface)] text-[var(--color-text-primary)]',
        secondary:
          'bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)] border border-[var(--color-border)]',
        ghost: 'bg-transparent text-[var(--color-text-primary)]',
        link: 'bg-transparent text-[var(--color-text-secondary)] underline-offset-4',
      },
      size: {
        sm: 'h-9 px-scale-4',
        md: 'h-11 px-scale-6',
        lg: 'h-12 px-scale-8',
        icon: 'size-11 p-0',
      },
      loading: {
        true: 'cursor-wait',
        false: '',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
      loading: false,
    },
  },
)

export type ButtonVariantProps = VariantProps<typeof buttonVariants>
