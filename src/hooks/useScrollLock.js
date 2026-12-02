import { useLayoutEffect } from 'react'

let activeLocks = 0

/** Blokuje przewijanie strony (menu mobilne, lightbox, okno regulaminu). */
export function useScrollLock(active) {
  useLayoutEffect(() => {
    if (!active) return undefined
    const scrollbar = window.innerWidth - document.documentElement.clientWidth
    activeLocks += 1
    document.body.classList.add('is-locked')
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`

    return () => {
      activeLocks -= 1
      if (activeLocks === 0) {
        document.body.classList.remove('is-locked')
        document.body.style.paddingRight = ''
      }
    }
  }, [active])
}
