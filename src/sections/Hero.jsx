import { ArrowUpRight } from 'lucide-react'
import { hero, styles as styleList } from '../data/content'
import { site } from '../data/site'
import { ButtonLink } from '../components/Button'
import { InstagramIcon, LilyMark } from '../components/Icons'
import Reveal from '../components/Reveal'
import ResponsiveImage from '../components/ResponsiveImage'
import { handleAnchorClick } from '../utils/scroll'
import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <Reveal as="p" className={styles.eyebrow}>
            <LilyMark size={18} />
            {hero.eyebrow}
          </Reveal>

          <Reveal as="h1" id="hero-title" className={styles.title} delay={80}>
            {hero.titleLead} <em>{hero.titleAccent}</em> <span className={styles.titleTail}>{hero.titleTail}</span>
          </Reveal>

          <Reveal as="p" className={styles.lead} delay={160}>
            {hero.lead}
          </Reveal>

          <Reveal className={styles.actions} delay={240}>
            <ButtonLink href={site.instagram.dmUrl} variant="primary" icon={ArrowUpRight}>
              Umów wizytę
            </ButtonLink>
            <ButtonLink href="#galeria" variant="outline" onClick={handleAnchorClick}>
              Zobacz moje prace
            </ButtonLink>
          </Reveal>

          <Reveal as="p" className={styles.note} delay={320}>
            <InstagramIcon size={16} />
            {hero.note}
          </Reveal>
        </div>

        <div className={styles.visual}>
          <Reveal className={styles.main} delay={120}>
            <div className={styles.frameWrap}>
              <div className={styles.mainFrame}>
                <ResponsiveImage
                  name={hero.image.name}
                  alt={hero.image.alt}
                  priority
                  sizes="(min-width: 961px) 44vw, 92vw"
                  className={styles.mainImage}
                />
              </div>
            </div>
            <p className={styles.caption}>
              <span aria-hidden="true">—</span> {hero.imageCaption}
            </p>
          </Reveal>
          <Reveal className={styles.detail} delay={380}>
            <ResponsiveImage name={hero.detailImage.name} alt={hero.detailImage.alt} sizes="(min-width: 961px) 16vw, 36vw" className={styles.detailImage} />
          </Reveal>
        </div>
      </div>

      <div className={styles.strip}>
        <ul className={`container ${styles.stripList}`} aria-label="Style i zdobienia">
          {styleList.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
