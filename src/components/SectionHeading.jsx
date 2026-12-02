import Reveal from './Reveal'
import styles from './SectionHeading.module.css'

/** Nagłówek sekcji: numer + etykieta, tytuł (z opcjonalnym akcentem kursywą) i wstęp. */
export default function SectionHeading({ index, eyebrow, title, accent, lead, id, align = 'left', className = '' }) {
  return (
    <header className={`${styles.heading} ${align === 'center' ? styles.center : ''} ${className}`}>
      <Reveal as="p" className={styles.eyebrow}>
        {index && <span className={styles.index}>{index}</span>}
        <span className={styles.rule} aria-hidden="true" />
        <span>{eyebrow}</span>
      </Reveal>
      <Reveal as="h2" id={id} className={styles.title} delay={80}>
        {title}
        {accent && (
          <>
            {' '}
            <em>{accent}</em>
          </>
        )}
      </Reveal>
      {lead && (
        <Reveal as="p" className={styles.lead} delay={160}>
          {lead}
        </Reveal>
      )}
    </header>
  )
}
