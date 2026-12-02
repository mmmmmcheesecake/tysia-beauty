import { ScrollText } from 'lucide-react'
import { faqIntro } from '../data/content'
import { faq } from '../data/faq'
import Accordion from '../components/Accordion'
import { Button } from '../components/Button'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import styles from './Faq.module.css'

export default function Faq({ onOpenRules }) {
  return (
    <section id="faq" className={styles.faq} aria-labelledby="faq-title" tabIndex={-1}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.aside}>
          <SectionHeading index="05" eyebrow={faqIntro.eyebrow} title={faqIntro.title} lead={faqIntro.lead} id="faq-title" />
          <Reveal delay={220}>
            <Button variant="outline" icon={ScrollText} onClick={onOpenRules} aria-haspopup="dialog">
              Pełny regulamin wizyt
            </Button>
          </Reveal>
        </div>
        <Reveal className={styles.list} delay={120}>
          <Accordion items={faq} />
        </Reveal>
      </div>
    </section>
  )
}
