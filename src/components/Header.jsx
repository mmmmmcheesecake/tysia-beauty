import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { navigation, site } from '../data/site'
import { useActiveSection } from '../hooks/useActiveSection'
import { useScrollLock } from '../hooks/useScrollLock'
import { scrollToSection } from '../utils/scroll'
import { ButtonLink } from './Button'
import { InstagramIcon, LilyMark } from './Icons'
import styles from './Header.module.css'

const NAV_IDS = navigation.map((item) => item.id)

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const toggleRef = useRef(null)
  const panelRef = useRef(null)
  const active = useActiveSection(NAV_IDS)

  useScrollLock(open)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Esc zamyka menu, zmiana na widok desktopowy również.
  useEffect(() => {
    if (!open) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    const desktop = window.matchMedia('(min-width: 961px)')
    const onChange = (event) => event.matches && setOpen(false)
    document.addEventListener('keydown', onKeyDown)
    desktop.addEventListener('change', onChange)
    panelRef.current?.querySelector('a')?.focus()
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      desktop.removeEventListener('change', onChange)
    }
  }, [open])

  const go = (event, id) => {
    event.preventDefault()
    setOpen(false)
    scrollToSection(id)
  }

  return (
    <header className={`${styles.header} ${scrolled || open ? styles.solid : ''}`}>
      <div className={`container ${styles.bar}`}>
        <a href="#top" className={styles.logo} onClick={(event) => go(event, 'top')} aria-label="Tysia Beauty — początek strony">
          <LilyMark size={20} className={styles.logoMark} />
          <span>Tysia</span>
          <span className={styles.logoSecond}>Beauty</span>
        </a>

        <nav className={styles.nav} aria-label="Menu główne">
          <ul>
            {navigation.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={styles.link}
                  aria-current={active === item.id ? 'true' : undefined}
                  onClick={(event) => go(event, item.id)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <ButtonLink href={site.instagram.dmUrl} variant="primary" size="small" className={styles.cta}>
            Umów wizytę
          </ButtonLink>
          <button
            ref={toggleRef}
            type="button"
            className={styles.toggle}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Zamknij menu' : 'Otwórz menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={24} strokeWidth={1.25} aria-hidden="true" /> : <Menu size={24} strokeWidth={1.25} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        ref={panelRef}
        className={`${styles.panel} ${open ? styles.panelOpen : ''}`}
        inert={!open}
      >
        <nav aria-label="Menu mobilne" className={`container ${styles.panelInner}`}>
          <ol className={styles.panelList}>
            {navigation.map((item, index) => (
              <li key={item.id} style={{ '--i': index }}>
                <a href={`#${item.id}`} className={styles.panelLink} onClick={(event) => go(event, item.id)}>
                  <span className={styles.panelNumber}>{String(index + 1).padStart(2, '0')}</span>
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
          <div className={styles.panelFooter}>
            <ButtonLink href={site.instagram.dmUrl} variant="primary" icon={ArrowUpRight}>
              Umów wizytę
            </ButtonLink>
            <a href={site.instagram.profileUrl} target="_blank" rel="noopener noreferrer" className={styles.panelInstagram}>
              <InstagramIcon size={18} />@{site.instagram.handle}
              <span className="visually-hidden"> (otwiera się w nowej karcie)</span>
            </a>
          </div>
        </nav>
      </div>
    </header>
  )
}
