import { lazy, type ComponentType, type LazyExoticComponent } from 'react'

export function lazyLoad<T extends ComponentType<unknown>>(
  factory: () => Promise<{ default: T }>,
): LazyExoticComponent<T> {
  return lazy(factory)
}

export function preloadComponent<T extends ComponentType<unknown>>(
  component: LazyExoticComponent<T>,
) {
  const payload = (component as unknown as { _payload?: { _status?: number; _result?: unknown } })
    ._payload

  if (payload && payload._status === -1) {
    void payload._result
  }
}
