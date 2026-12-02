import { useId, useState } from 'react'
import styles from './Accordion.module.css'

/** Rozwijane pytania (FAQ). Można otworzyć kilka naraz; zamknięte panele są nieaktywne dla klawiatury. */
export default function Accordion({ items, defaultOpen = [0] }) {
  const [open, setOpen] = useState(() => new Set(defaultOpen))
  const baseId = useId()

  const toggle = (index) =>
    setOpen((current) => {
      const next = new Set(current)
      if (next.has(index)) next.delete(index)
      else next.add(index)
      return next
    })

  return (
    <div className={styles.accordion}>
      {items.map((item, index) => {
        const isOpen = open.has(index)
        const buttonId = `${baseId}-button-${index}`
        const panelId = `${baseId}-panel-${index}`
        return (
          <div key={item.question} className={styles.item} data-open={isOpen || undefined}>
            <h3 className={styles.heading}>
              <button
                id={buttonId}
                type="button"
                className={styles.trigger}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(index)}
              >
                <span className={styles.number} aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className={styles.question}>{item.question}</span>
                <span className={styles.icon} aria-hidden="true" />
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={buttonId} className={styles.panel} inert={!isOpen}>
              <div className={styles.panelInner}>
                <div className={styles.answer}>
                  {item.answer.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
