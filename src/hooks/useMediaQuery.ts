import { useSyncExternalStore } from 'react'

function getMediaQueryList(query: string) {
  if (typeof window === 'undefined') return null
  return window.matchMedia(query)
}

function subscribe(query: string) {
  return (callback: () => void) => {
    const mql = getMediaQueryList(query)
    if (!mql) return () => {}
    mql.addEventListener('change', callback)
    return () => mql.removeEventListener('change', callback)
  }
}

function getSnapshot(query: string) {
  const mql = getMediaQueryList(query)
  return mql?.matches ?? false
}

export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    subscribe(query),
    () => getSnapshot(query),
    () => false,
  )
}
