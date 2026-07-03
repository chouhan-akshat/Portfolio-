import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'

export interface NavigationItem {
  id: string
  label: string
  href: string
}

export interface NavigationContextValue {
  items: NavigationItem[]
  activeId: string | null
  isOpen: boolean
  setActiveId: (id: string | null) => void
  setOpen: (open: boolean) => void
}

const NavigationContext = createContext<NavigationContextValue | null>(null)

export interface NavigationProviderProps {
  children: ReactNode
  items?: NavigationItem[]
  defaultActiveId?: string | null
}

export function NavigationProvider({
  children,
  items = [],
  defaultActiveId = null,
}: NavigationProviderProps) {
  const [activeId, setActiveId] = useState<string | null>(defaultActiveId)
  const [isOpen, setOpen] = useState(false)

  const value = useMemo(
    () => ({
      items,
      activeId,
      isOpen,
      setActiveId,
      setOpen,
    }),
    [activeId, isOpen, items],
  )

  return (
    <NavigationContext.Provider value={value}>{children}</NavigationContext.Provider>
  )
}

export function useNavigation() {
  const context = useContext(NavigationContext)

  if (!context) {
    throw new Error('useNavigation must be used within NavigationProvider')
  }

  return context
}
