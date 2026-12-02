import { ArrowUp } from 'lucide-react'
import { navigation, site } from '../data/site'
import { InstagramIcon, LilyMark } from '../components/Icons'
import { scrollToSection } from '../utils/scroll'
import styles from './Footer.module.css'

export default function Footer({ onOpenRules }) {
  const year = new Date().getFullYear()

  const go = (event, id) => {
    event.preventDefault()
    scrollToSection(id)
  }

  return (
    <footer className={styles.footer} data-theme="dark">
      <div className={`container ${styles.top}`}>
        <div className={styles.brand}>
          <p className={styles.wordmark}>
            <LilyMark size={26} className={styles.mark} />
            Tysia Beauty
          </p>
          <p className={styles.tagline}>
            {site.owner} · {site.role.toLowerCase()} · {site.location.locality}, {site.location.commune}
          </p>
        </div>

        <nav aria-label="Stopka" className={styles.col}>
          <p className={styles.colTitle}>Strona</p>
          <ul>
            {navigation.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} onClick={(event) => go(event, item.id)}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.col}>
          <p className={styles.colTitle}>Kontakt</p>
          <ul>
            <li>
              <a href={site.instagram.profileUrl} target="_blank" rel="noopener noreferrer" className={styles.iconLink}>
                <InstagramIcon size={16} />@{site.instagram.handle}
                <span className="visually-hidden"> (otwiera się w nowej karcie)</span>
              </a>
            </li>
            <li>
              <a href={site.instagram.dmUrl} target="_blank" rel="noopener noreferrer">
                Rezerwacje: wiadomość prywatna
                <span className="visually-hidden"> (otwiera się w nowej karcie)</span>
              </a>
            </li>
            {site.phone && (
              <li>
                <a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a>
              </li>
            )}
            {site.email && (
              <li>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
            )}
            <li>
              <button type="button" className={styles.linkButton} onClick={onOpenRules} aria-haspopup="dialog">
                Regulamin wizyt
              </button>
            </li>
          </ul>
        </div>
      </div>

      <div className={`container ${styles.bottom}`}>
        <p>
          © {year} Tysia Beauty · {site.owner}. Wszelkie prawa zastrzeżone.
        </p>
        <a href="#top" className={styles.toTop} onClick={(event) => go(event, 'top')}>
          Do góry <ArrowUp size={14} strokeWidth={1.5} aria-hidden="true" />
        </a>
      </div>
    </footer>
  )
}
