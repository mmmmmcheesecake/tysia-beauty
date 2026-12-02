import { about } from '../data/content'
import { LilyMark } from '../components/Icons'
import Reveal from '../components/Reveal'
import ResponsiveImage from '../components/ResponsiveImage'
import styles from './About.module.css'

export default function About() {
  return (
    <section id="o-mnie" className={styles.about} aria-labelledby="o-mnie-title" tabIndex={-1}>
      <div className={`container ${styles.grid}`}>
        <Reveal className={styles.portrait}>
          <div className={styles.portraitFrame}>
            <ResponsiveImage name={about.image.name} alt={about.image.alt} sizes="(min-width: 961px) 34vw, 80vw" className={styles.portraitImage} />
          </div>
          <p className={styles.portraitCaption}>{about.image.caption}</p>
        </Reveal>

        <div className={styles.copy}>
          <Reveal as="p" className={styles.eyebrow}>
            <span className={styles.index}>01</span>
            <span className={styles.rule} aria-hidden="true" />
            {about.eyebrow}
          </Reveal>
          <Reveal as="h2" id="o-mnie-title" className={styles.title} delay={80}>
            {about.title} <em>{about.titleAccent}</em>
          </Reveal>

          <div className={styles.text}>
            {about.paragraphs.map((paragraph, index) => (
              <Reveal as="p" key={paragraph} delay={120 + index * 60}>
                {paragraph}
              </Reveal>
            ))}
          </div>

          <Reveal as="figure" className={styles.quote} delay={160}>
            <blockquote>
              <p>{about.quote}</p>
            </blockquote>
            <figcaption>
              <LilyMark size={16} /> {about.signature}
            </figcaption>
          </Reveal>

          <Reveal as="dl" className={styles.facts} delay={200}>
            {about.facts.map((fact) => (
              <div key={fact.label} className={styles.fact}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </Reveal>
        </div>
      </div>

      <div className={`container ${styles.place}`}>
        <Reveal className={styles.placeText}>
          <h3 className={styles.placeTitle}>{about.place.title}</h3>
          <p>{about.place.text}</p>
        </Reveal>
        {about.place.images.map((image, index) => (
          <Reveal key={image.name} className={styles.placeImage} delay={120 + index * 120}>
            <ResponsiveImage name={image.name} alt={image.alt} sizes="(min-width: 961px) 30vw, 90vw" />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
