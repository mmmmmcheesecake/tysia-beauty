import { useCallback, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react'
import ResponsiveImage, { imageUrl } from './ResponsiveImage'
import { useScrollLock } from '../hooks/useScrollLock'
import styles from './Lightbox.module.css'

const FOCUSABLE = 'button:not([disabled]), a[href]'

/**
 * Podgląd zdjęć: strzałki ← →, Esc, kliknięcie poza zdjęciem zamyka,
 * przesunięcie palcem na telefonie, fokus zamknięty w oknie.
 */
export default function Lightbox({ items, index, onClose, onIndexChange, label = 'Podgląd zdjęcia' }) {
  const dialogRef = useRef(null)
  const closeRef = useRef(null)
  const touchStart = useRef(null)
  const count = items.length
  const item = items[index]

  useScrollLock(true)

  const prev = useCallback(() => onIndexChange((index - 1 + count) % count), [index, count, onIndexChange])
  const next = useCallback(() => onIndexChange((index + 1) % count), [index, count, onIndexChange])

  // Fokus na przycisku zamknięcia; po zamknięciu wraca do zdjęcia, które otworzyło podgląd.
  useEffect(() => {
    const opener = document.activeElement
    closeRef.current?.focus()
    return () => {
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus({ preventScroll: true })
    }
  }, [])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        prev()
      } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        next()
      } else if (event.key === 'Tab' && dialogRef.current) {
        const focusable = [...dialogRef.current.querySelectorAll(FOCUSABLE)]
        if (!focusable.length) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [onClose, prev, next])

  // Wczytaj z wyprzedzeniem sąsiednie zdjęcia.
  useEffect(() => {
    if (count < 2) return
    ;[index - 1, index + 1].forEach((i) => {
      const neighbour = items[(i + count) % count]
      const img = new Image()
      img.src = imageUrl(neighbour.name, 960)
    })
  }, [index, count, items])

  const closeOnBackdrop = (event) => {
    if (event.target === event.currentTarget) onClose()
  }

  const onTouchStart = (event) => {
    const t = event.touches[0]
    touchStart.current = { x: t.clientX, y: t.clientY }
  }

  const onTouchEnd = (event) => {
    if (!touchStart.current) return
    const t = event.changedTouches[0]
    const dx = t.clientX - touchStart.current.x
    const dy = t.clientY - touchStart.current.y
    touchStart.current = null
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) next()
      else prev()
    }
  }

  return createPortal(
    <div
      ref={dialogRef}
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-label={label}
      onClick={closeOnBackdrop}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className={styles.topbar}>
        <p className={styles.counter} aria-live="polite">
          <span className="visually-hidden">Zdjęcie </span>
          {index + 1} <span aria-hidden="true">/</span>
          <span className="visually-hidden"> z </span> {count}
        </p>
        <button ref={closeRef} type="button" className={styles.iconButton} onClick={onClose} aria-label="Zamknij podgląd (Esc)">
          <X size={22} strokeWidth={1.25} aria-hidden="true" />
        </button>
      </div>

      {count > 1 && (
        <button type="button" className={`${styles.iconButton} ${styles.nav} ${styles.prev}`} onClick={prev} aria-label="Poprzednie zdjęcie">
          <ChevronLeft size={28} strokeWidth={1} aria-hidden="true" />
        </button>
      )}

      <figure className={styles.stage} onClick={closeOnBackdrop}>
        <ResponsiveImage
          key={item.name}
          name={item.name}
          alt={item.alt}
          sizes="(min-width: 1024px) 64vw, 100vw"
          loading="eager"
          className={styles.image}
          style={{ backgroundColor: 'transparent' }}
        />
        {(item.caption || item.href) && (
          <figcaption className={styles.caption}>
            {item.caption && <span>{item.caption}</span>}
            {item.href && (
              <a href={item.href} target="_blank" rel="noopener noreferrer" className={styles.link}>
                Zobacz post na Instagramie
                <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
                <span className="visually-hidden"> (otwiera się w nowej karcie)</span>
              </a>
            )}
          </figcaption>
        )}
      </figure>

      {count > 1 && (
        <button type="button" className={`${styles.iconButton} ${styles.nav} ${styles.next}`} onClick={next} aria-label="Następne zdjęcie">
          <ChevronRight size={28} strokeWidth={1} aria-hidden="true" />
        </button>
      )}
    </div>,
    document.body,
  )
}
