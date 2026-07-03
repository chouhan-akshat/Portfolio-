import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { useNavigation } from './NavigationContext'

export interface NavigationProps {
  className?: string
  brand?: ReactNode
  actions?: ReactNode
}

export function Navigation({ className, brand, actions }: NavigationProps) {
  const { items, activeId } = useNavigation()

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-[var(--z-navigation)]',
        'border-b border-[var(--color-border)]/60 bg-[var(--color-bg)]/80 backdrop-blur-md',
        className,
      )}
    >
      <nav
        aria-label="Primary"
        className="grid-shell flex h-16 items-center justify-between gap-scale-6"
      >
        <div className="min-w-0">{brand}</div>

        <ul className="hidden items-center gap-scale-8 md:flex">
          {items.map((item) => (
            <li key={item.id}>
              <a
                href={item.href}
                data-cursor-hover
                aria-current={activeId === item.id ? 'page' : undefined}
                className="text-label text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text-primary)]"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-scale-4">{actions}</div>
      </nav>
    </header>
  )
}
