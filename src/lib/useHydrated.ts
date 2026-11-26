import { useSyncExternalStore } from 'react'

const subscribe = () => () => {}

/**
 * false while a pre-built page is being "hydrated", true afterwards.
 * Use it for anything the pre-built HTML can't know, like ?query=values in the address.
 */
export function useHydrated() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  )
}
