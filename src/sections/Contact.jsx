import { useState } from 'react'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { contactIntro } from '../data/content'
import { site } from '../data/site'
import { Button, ButtonLink } from '../components/Button'
import { InstagramIcon } from '../components/Icons'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import styles from './Contact.module.css'

const { location } = site
const placeLabel = [location.street, location.postalCode && `${location.postalCode} ${location.locality}`, !location.postalCode && location.locality]
  .filter(Boolean)
  .join(', ')
const mapsQuery = encodeURIComponent(location.street ? `${location.street}, ${location.postalCode ?? ''} ${location.locality}` : location.mapQuery)
const mapsLink = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`
const mapsEmbed = `https://www.google.com/maps?q=${mapsQuery}&z=13&output=embed`

export default function Contact({ onOpenRules }) {
  const [mapVisible, setMapVisible] = useState(false)

  const details = [
    { label: 'Rezerwacje', value: site.booking },
    {
      label: 'Instagram',
      value: (
        <a href={site.instagram.profileUrl} target="_blank" rel="noopener noreferrer">
          @{site.instagram.handle}
          <span className="visually-hidden"> (otwiera się w nowej karcie)</span>
        </a>
      ),
    },
    site.phone && { label: 'Telefon', value: <a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a> },
    site.email && { label: 'E-mail', value: <a href={`mailto:${site.email}`}>{site.email}</a> },
    {
      label: 'Lokalizacja',
      value: (
        <>
          {placeLabel}
          <span className={styles.sub}>
            {location.commune}, woj. {location.region}
          </span>
        </>
      ),
    },
    site.openingHours && {
      label: 'Godziny',
      value: site.openingHours.map((row) => (
        <span key={row.days} className={styles.hoursRow}>
          {row.days}: {row.hours}
        </span>
      )),
    },
    { label: 'Płatność', value: site.payment },
    {
      label: 'Odwołanie wizyty',
      value: (
        <>
          {site.cancellation}
          <button type="button" className={styles.inlineLink} onClick={onOpenRules} aria-haspopup="dialog">
            Regulamin wizyt
          </button>
        </>
      ),
    },
  ].filter(Boolean)

  return (
    <section id="kontakt" className={styles.contact} aria-labelledby="kontakt-title" tabIndex={-1}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.info}>
          <SectionHeading
            index="06"
            eyebrow={contactIntro.eyebrow}
            title={contactIntro.title}
            accent={contactIntro.titleAccent}
            lead={contactIntro.lead}
            id="kontakt-title"
          />

          <Reveal className={styles.actions} delay={200}>
            <ButtonLink href={site.instagram.dmUrl} variant="primary" icon={ArrowUpRight}>
              Napisz na Instagramie
            </ButtonLink>
            <ButtonLink href={site.instagram.profileUrl} variant="outline" icon={InstagramIcon}>
              Zobacz profil
            </ButtonLink>
          </Reveal>

          <Reveal as="dl" className={styles.details} delay={260}>
            {details.map((row) => (
              <div key={row.label} className={styles.row}>
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </Reveal>
        </div>

        <Reveal className={styles.mapCard} delay={160}>
          {mapVisible ? (
            <iframe
              className={styles.map}
              src={mapsEmbed}
              title={`Mapa: ${location.mapQuery}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          ) : (
            <div className={styles.mapPlaceholder}>
              <MapPin size={28} strokeWidth={1} aria-hidden="true" className={styles.mapIcon} />
              <p className={styles.mapPlace}>{location.locality}</p>
              <p className={styles.mapSub}>
                {location.commune} · woj. {location.region}
              </p>
              <p className={styles.mapNote}>Mapa Google wczyta się dopiero po kliknięciu.</p>
              <div className={styles.mapActions}>
                <Button variant="outline" size="small" onClick={() => setMapVisible(true)}>
                  Pokaż mapę
                </Button>
                <ButtonLink href={mapsLink} variant="outline" size="small" icon={ArrowUpRight}>
                  Mapy Google
                </ButtonLink>
              </div>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  )
}
