import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { rules, rulesClosing } from '../data/rules'
import { useScrollLock } from '../hooks/useScrollLock'
import styles from './RulesDialog.module.css'

/** Pełny regulamin wizyt w natywnym oknie <dialog> (Esc zamyka, fokus wraca na przycisk). */
export default function RulesDialog({ open, onClose }) {
  const ref = useRef(null)
  useScrollLock(open)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      aria-labelledby="rules-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === ref.current) onClose()
      }}
    >
      <div className={styles.inner}>
        <header className={styles.header}>
          <div>
            <p className={styles.eyebrow}>Tysia Beauty</p>
            <h2 id="rules-title" className={styles.title}>
              Regulamin <em>wizyt</em>
            </h2>
          </div>
          <button type="button" className={styles.close} onClick={onClose} aria-label="Zamknij regulamin">
            <X size={22} strokeWidth={1.25} aria-hidden="true" />
          </button>
        </header>

        <ol className={styles.list}>
          {rules.map((section, index) => (
            <li key={section.title} className={styles.section}>
              <h3 className={styles.sectionTitle}>
                <span className={styles.number}>{index + 1}.</span> {section.title}
              </h3>
              <ul className={styles.items}>
                {section.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <p className={styles.closing}>{rulesClosing}</p>
      </div>
    </dialog>
  )
}
