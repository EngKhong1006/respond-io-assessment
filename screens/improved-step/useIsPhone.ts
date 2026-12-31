import { useSyncExternalStore } from 'react'

const phone = window.matchMedia('(max-width: 767px)')
const watch = (update: () => void) => {
  phone.addEventListener('change', update)
  return () => phone.removeEventListener('change', update)
}

/* True on a phone-sized screen. */
export const useIsPhone = () => useSyncExternalStore(watch, () => phone.matches)
