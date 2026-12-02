/**
 * Optymalizacja zdjęć: source-images/*.jpg|png → public/images/<nazwa>-<szerokość>.webp
 * oraz manifest src/data/images.json (wymiary, dostępne szerokości, kolor tła).
 *
 * Użycie: npm run images
 * Nowe zdjęcie: wrzuć plik do source-images/ (nazwa = identyfikator, np. french-mleczny.jpg),
 * uruchom skrypt i dopisz zdjęcie w src/data/gallery.js.
 */
import { readdir, mkdir, writeFile, stat } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const srcDir = path.join(root, 'source-images')
const outDir = path.join(root, 'public', 'images')
const manifestPath = path.join(root, 'src', 'data', 'images.json')

const WIDTHS = [480, 960, 1440]
const QUALITY = 78

const toHex = ({ r, g, b }) => '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('')

async function main() {
  await mkdir(outDir, { recursive: true })
  const files = (await readdir(srcDir)).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).sort()
  const manifest = {}
  let bytes = 0

  for (const file of files) {
    const name = path.parse(file).name
    const input = sharp(path.join(srcDir, file)).rotate()
    const meta = await input.metadata()
    const { dominant } = await input.clone().stats()
    const widths = WIDTHS.filter((w) => w < meta.width)
    widths.push(Math.min(meta.width, WIDTHS[WIDTHS.length - 1]))
    const unique = [...new Set(widths)].sort((a, b) => a - b)

    for (const w of unique) {
      const out = path.join(outDir, `${name}-${w}.webp`)
      await input.clone().resize({ width: w, withoutEnlargement: true }).webp({ quality: QUALITY }).toFile(out)
      bytes += (await stat(out)).size
    }

    manifest[name] = {
      width: meta.width,
      height: meta.height,
      widths: unique,
      color: toHex(dominant),
    }
    console.log(`✓ ${name} (${meta.width}×${meta.height}) → ${unique.join(', ')}`)
  }

  await writeFile(manifestPath, JSON.stringify(manifest, null, 2) + '\n')

  // Obraz do udostępniania (Open Graph) i ikona dla iOS
  const ogSource = path.join(srcDir, 'hero-chrome-perlowy.jpg')
  await sharp(ogSource)
    .resize(1200, 630, { fit: 'cover', position: 'attention' })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(path.join(root, 'public', 'og-image.jpg'))
  await sharp(path.join(root, 'public', 'favicon.svg'), { density: 300 })
    .resize(180, 180)
    .flatten({ background: '#f1e3de' })
    .png()
    .toFile(path.join(root, 'public', 'apple-touch-icon.png'))
  console.log('✓ og-image.jpg, apple-touch-icon.png')
  console.log(`\n${files.length} zdjęć, ${(bytes / 1024 / 1024).toFixed(1)} MB WebP → public/images/`)
  console.log(`Manifest: ${path.relative(root, manifestPath)}`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
