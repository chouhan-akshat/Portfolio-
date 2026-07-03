import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { Loader2 } from 'lucide-react'
import { cn } from '@/lib/cn'
import { buttonVariants, type ButtonVariantProps } from './buttonVariants'

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    ButtonVariantProps {
  leftIcon?: ReactNode
  rightIcon?: ReactNode
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      loading,
      leftIcon,
      rightIcon,
      children,
      disabled,
      ...props
    },
    ref,
  ) => {
    const isDisabled = Boolean(disabled || loading)

    return (
      <button
        ref={ref}
        type="button"
        data-cursor-hover
        className={cn(buttonVariants({ variant, size, loading }), className)}
        disabled={isDisabled}
        aria-busy={loading || undefined}
        {...props}
      >
        {loading ? <Loader2 aria-hidden className="size-4 animate-spin" /> : leftIcon}
        {children}
        {!loading ? rightIcon : null}
      </button>
    )
  },
)

Button.displayName = 'Button'
