import { useCallback, useMemo, useRef, useState } from 'react'
import { ArrowUpRight, Plus } from 'lucide-react'
import { galleryIntro } from '../data/content'
import { gallery, galleryInitialCount, instagramPostUrl, metamorphoses } from '../data/gallery'
import { site } from '../data/site'
import { Button, ButtonLink } from '../components/Button'
import Lightbox from '../components/Lightbox'
import Reveal from '../components/Reveal'
import ResponsiveImage from '../components/ResponsiveImage'
import SectionHeading from '../components/SectionHeading'
import styles from './Gallery.module.css'

const galleryItems = gallery.map((item) => ({ ...item, href: item.post ? instagramPostUrl(item.post) : null }))

export default function Gallery() {
  const [expanded, setExpanded] = useState(false)
  const [viewer, setViewer] = useState(null) // { group: 'gallery' | 'metamorphoses', index }
  const gridRef = useRef(null)

  const visible = expanded ? galleryItems : galleryItems.slice(0, galleryInitialCount)
  const hiddenCount = galleryItems.length - galleryInitialCount

  const viewerItems = useMemo(() => {
    if (!viewer) return null
    return viewer.group === 'gallery' ? galleryItems : metamorphoses
  }, [viewer])

  const close = useCallback(() => setViewer(null), [])
  const changeIndex = useCallback((index) => setViewer((current) => (current ? { ...current, index } : current)), [])

  const showMore = () => {
    setExpanded(true)
    // Fokus na pierwszym nowo pokazanym zdjęciu (dostępność klawiaturowa).
    requestAnimationFrame(() => {
      gridRef.current?.querySelectorAll('button')[galleryInitialCount]?.focus({ preventScroll: true })
    })
  }

  return (
    <section id="galeria" className={styles.gallery} aria-labelledby="galeria-title" tabIndex={-1}>
      <div className="container">
        <div className={styles.head}>
          <SectionHeading index="03" eyebrow={galleryIntro.eyebrow} title={galleryIntro.title} lead={galleryIntro.lead} id="galeria-title" />
          <Reveal delay={200}>
            <ButtonLink href={site.instagram.profileUrl} variant="outline" icon={ArrowUpRight}>
              @{site.instagram.handle}
            </ButtonLink>
          </Reveal>
        </div>

        <ul ref={gridRef} id="galeria-lista" className={styles.masonry}>
          {visible.map((item, index) => {
            return (
              <Reveal as="li" key={item.name} className={styles.tile} delay={(index % 3) * 90}>
                <button
                  type="button"
                  className={styles.tileButton}
                  onClick={() => setViewer({ group: 'gallery', index })}
                  aria-label={`Powiększ zdjęcie: ${item.caption}`}
                >
                  <ResponsiveImage
                    name={item.name}
                    alt={item.alt}
                    sizes="(min-width: 1100px) 380px, (min-width: 640px) 45vw, 50vw"
                    className={styles.tileImage}
                  />
                  <span className={styles.tileCaption} aria-hidden="true">
                    {item.caption}
                  </span>
                </button>
              </Reveal>
            )
          })}
        </ul>

        <div className={styles.more}>
          {!expanded && hiddenCount > 0 && (
            <Button variant="outline" icon={Plus} onClick={showMore} aria-controls="galeria-lista" aria-expanded={expanded}>
              Pokaż więcej prac ({hiddenCount})
            </Button>
          )}
          <ButtonLink href={site.instagram.profileUrl} variant="primary" icon={ArrowUpRight}>
            Więcej na Instagramie
          </ButtonLink>
        </div>

        <div className={styles.metamorphoses}>
          <Reveal className={styles.metaHead}>
            <h3 id="metamorfozy-title" className={styles.metaTitle}>
              Metamorfozy <em>przed i po</em>
            </h3>
            <p className={styles.metaLead}>Z wyróżnionej relacji „Metamorfozy” — korekty, odbudowa i nowe kształty.</p>
          </Reveal>
          <ul className={styles.metaList}>
            {metamorphoses.map((item, index) => (
              <Reveal as="li" key={item.name} delay={index * 70}>
                <button
                  type="button"
                  className={styles.metaButton}
                  onClick={() => setViewer({ group: 'metamorphoses', index })}
                  aria-label={`Powiększ: ${item.alt}`}
                >
                  <ResponsiveImage name={item.name} alt={item.alt} sizes="(min-width: 1100px) 200px, 42vw" className={styles.metaImage} />
                </button>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>

      {viewer && viewerItems && (
        <Lightbox
          items={viewerItems}
          index={viewer.index}
          onClose={close}
          onIndexChange={changeIndex}
          label={viewer.group === 'gallery' ? 'Galeria prac' : 'Metamorfozy'}
        />
      )}
    </section>
  )
}
