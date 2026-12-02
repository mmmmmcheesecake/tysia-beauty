import { testimonialsIntro } from '../data/content'
import { featuredTestimonial, testimonials } from '../data/testimonials'
import { LilyMark } from '../components/Icons'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import styles from './Testimonials.module.css'

export default function Testimonials() {
  return (
    <section id="opinie" className={styles.testimonials} aria-labelledby="opinie-title" tabIndex={-1}>
      <div className="container">
        <div className={styles.top}>
          <SectionHeading index="04" eyebrow={testimonialsIntro.eyebrow} title={testimonialsIntro.title} lead={testimonialsIntro.lead} id="opinie-title" />

          <Reveal as="figure" className={styles.featured} delay={120}>
            <span className={styles.mark} aria-hidden="true">
              „
            </span>
            <blockquote>
              <p>{featuredTestimonial.text}</p>
            </blockquote>
            <figcaption>
              <LilyMark size={14} /> Klientka Tysia Beauty
            </figcaption>
          </Reveal>
        </div>

        <ul className={styles.list}>
          {testimonials.map((item, index) => (
            <Reveal as="li" key={item.text} className={styles.item} delay={(index % 3) * 90}>
              <figure>
                <blockquote>
                  <p>„{item.text}”</p>
                </blockquote>
              </figure>
            </Reveal>
          ))}
        </ul>

        <p className={styles.source}>{testimonialsIntro.source}</p>
      </div>
    </section>
  )
}
