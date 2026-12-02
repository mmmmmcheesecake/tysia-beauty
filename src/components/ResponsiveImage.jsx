import manifest from '../data/images.json'

const base = import.meta.env.BASE_URL

export function imageUrl(name, width = 960) {
  const meta = manifest[name]
  if (!meta) return ''
  const w = meta.widths.find((candidate) => candidate >= width) ?? meta.widths[meta.widths.length - 1]
  return `${base}images/${name}-${w}.webp`
}

export function imageMeta(name) {
  return manifest[name]
}

/**
 * Zdjęcie z wariantami WebP (srcset) wygenerowanymi przez `npm run images`.
 * Wymiary z manifestu zapobiegają „skakaniu” układu podczas ładowania.
 */
export default function ResponsiveImage({
  name,
  alt,
  sizes = '100vw',
  priority = false,
  loading = 'lazy',
  className,
  style,
  ...rest
}) {
  const meta = manifest[name]
  if (!meta) {
    if (import.meta.env.DEV) console.warn(`[ResponsiveImage] Brak zdjęcia „${name}” w src/data/images.json — uruchom npm run images.`)
    return null
  }

  const srcSet = meta.widths.map((w) => `${base}images/${name}-${w}.webp ${w}w`).join(', ')

  return (
    <img
      src={imageUrl(name, 960)}
      srcSet={srcSet}
      sizes={sizes}
      width={meta.width}
      height={meta.height}
      alt={alt}
      loading={priority ? 'eager' : loading}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      className={className}
      style={{ backgroundColor: meta.color, ...style }}
      {...rest}
    />
  )
}
