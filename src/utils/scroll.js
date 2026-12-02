const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Płynne przewinięcie do sekcji + przeniesienie fokusu (dostępność z klawiatury).
 * Używane przez linki menu i przyciski typu „Zobacz moje prace”.
 */
export function scrollToSection(id) {
  const target = id === 'top' ? document.body : document.getElementById(id)
  if (!target) return

  requestAnimationFrame(() => {
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
      history.replaceState(null, '', window.location.pathname + window.location.search)
      return
    }
    target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' })
    target.focus({ preventScroll: true })
    history.replaceState(null, '', `#${id}`)
  })
}

/** Handler dla linków `href="#sekcja"`. */
export function handleAnchorClick(event) {
  const href = event.currentTarget.getAttribute('href')
  if (!href || !href.startsWith('#')) return
  event.preventDefault()
  scrollToSection(href.slice(1) || 'top')
}
