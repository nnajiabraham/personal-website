/**
 * Regenerates images that are drawn, not photographed: the default Open Graph card
 * and the stand-in images the fixture post uses. Run with `pnpm tsx scripts/make-images.ts`.
 */
import sharp from 'sharp'

const PAPER = '#F5F0E6'
const INK = '#2B2622'
const INK_2 = '#5C544C'
const ACCENT = '#C9F53A'
const LINE = '#DDD4C4'

const contours = (width: number, height: number) =>
  Array.from({ length: 9 }, (_, i) => {
    const y = (height / 9) * (i + 0.5)
    const lift = 18 + i * 4
    return `<path d="M0 ${y} C ${width * 0.25} ${y - lift}, ${width * 0.45} ${y + lift}, ${width * 0.7} ${y - lift / 2} S ${width} ${y + lift}, ${width} ${y}" fill="none" stroke="${LINE}" stroke-width="2"/>`
  }).join('')

const ogCard = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="${PAPER}"/>
  ${contours(1200, 630)}
  <rect x="80" y="170" width="1040" height="290" fill="${PAPER}"/>
  <text x="96" y="290" font-family="Helvetica, Arial, sans-serif" font-weight="700" font-size="92" letter-spacing="-3" fill="${INK}">Abraham Nnaji</text>
  <rect x="96" y="322" width="150" height="8" fill="${ACCENT}" stroke="${INK}" stroke-width="1"/>
  <text x="96" y="394" font-family="Helvetica, Arial, sans-serif" font-size="36" fill="${INK_2}">Senior Software Engineer · BC, Canada</text>
  <text x="96" y="440" font-family="Menlo, monospace" font-size="24" fill="${INK_2}">nnajiabraham.com</text>
</svg>`

const fixtureCover = `<svg xmlns="http://www.w3.org/2000/svg" width="1760" height="800">
  <rect width="1760" height="800" fill="${PAPER}"/>
  ${contours(1760, 800)}
  <circle cx="1180" cy="330" r="14" fill="${ACCENT}" stroke="${INK}" stroke-width="2"/>
</svg>`

const fixtureDiagram = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="240">
  <rect width="900" height="240" fill="${PAPER}"/>
  ${[60, 360, 660]
    .map(
      (x) =>
        `<rect x="${x}" y="70" width="180" height="100" fill="none" stroke="${INK}" stroke-width="3"/>`,
    )
    .join('')}
  <path d="M240 120 H360 M540 120 H660" stroke="${INK}" stroke-width="3"/>
</svg>`

const fixtures = 'content/templates/fixtures/everything'
await sharp(Buffer.from(ogCard)).png().toFile('public/og-default.png')
await sharp(Buffer.from(fixtureCover)).png().toFile(`${fixtures}/cover.png`)
await sharp(Buffer.from(fixtureDiagram)).png().toFile(`${fixtures}/diagram.png`)
console.log('wrote public/og-default.png and fixture images')
