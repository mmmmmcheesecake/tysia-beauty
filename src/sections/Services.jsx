import { ArrowUpRight } from 'lucide-react'
import { servicesIntro, styles as styleList } from '../data/content'
import { menNote, pricingNote, referral, services } from '../data/services'
import { site } from '../data/site'
import { ButtonLink } from '../components/Button'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import styles from './Services.module.css'

export default function Services() {
  return (
    <section id="oferta" className={styles.services} data-theme="dark" aria-labelledby="oferta-title" tabIndex={-1}>
      <div className="container">
        <div className={styles.head}>
          <SectionHeading index="02" eyebrow={servicesIntro.eyebrow} title={servicesIntro.title} id="oferta-title" />
          <Reveal as="p" className={styles.lead} delay={160}>
            {servicesIntro.lead}
          </Reveal>
        </div>

        <ol className={styles.list}>
          {services.map((service, index) => (
            <Reveal as="li" key={service.id} className={styles.item} delay={(index % 2) * 100}>
              <article aria-labelledby={`usluga-${service.id}`}>
                <header className={styles.itemHead}>
                  <span className={styles.number} aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 id={`usluga-${service.id}`} className={styles.name}>
                    {service.name}
                  </h3>
                  {service.price && <p className={styles.price}>{service.price}</p>}
                </header>
                <p className={styles.description}>{service.description}</p>

                <p className={styles.forWhomLabel}>Dla kogo?</p>
                <ul className={styles.forWhom}>
                  {service.forWhom.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                {(service.durability || service.duration) && (
                  <dl className={styles.meta}>
                    {service.durability && (
                      <div>
                        <dt>Trwałość</dt>
                        <dd>{service.durability}</dd>
                      </div>
                    )}
                    {service.duration && (
                      <div>
                        <dt>Czas wizyty</dt>
                        <dd>{service.duration}</dd>
                      </div>
                    )}
                  </dl>
                )}
              </article>
            </Reveal>
          ))}
        </ol>

        <div className={styles.extras}>
          <Reveal className={styles.extra}>
            <h3 className={styles.extraTitle}>Zdobienia</h3>
            <ul className={styles.tags} aria-label="Przykładowe zdobienia">
              {styleList.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className={styles.small}>{menNote}</p>
          </Reveal>

          <Reveal className={styles.extra} delay={100}>
            <h3 className={styles.extraTitle}>{pricingNote.title}</h3>
            <p className={styles.extraText}>{pricingNote.text}</p>
            <ButtonLink href={site.instagram.dmUrl} variant="light" icon={ArrowUpRight}>
              Zapytaj o termin
            </ButtonLink>
          </Reveal>

          {referral.enabled && (
            <Reveal className={`${styles.extra} ${styles.referral}`} delay={200}>
              <h3 className={styles.extraTitle}>{referral.title}</h3>
              <ol className={styles.steps}>
                {referral.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  )
}
