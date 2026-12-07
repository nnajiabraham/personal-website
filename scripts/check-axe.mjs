import { globSync } from 'node:fs'
import { createServer } from 'node:http'
import { AxeBuilder } from '@axe-core/playwright'
import { chromium } from 'playwright'
import sirv from 'sirv'

const DIST = 'dist/client'

const pages = globSync('**/{index,404}.html', { cwd: DIST })
  .map((file) => '/' + file.replace(/(^|\/)index\.html$/, '$1'))
  .sort()

const serve = sirv(DIST, { dev: true, extensions: ['html'] })
const server = createServer(serve)
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
const origin = `http://127.0.0.1:${server.address().port}`

const browser = await chromium.launch()
const context = await browser.newContext({ reducedMotion: 'reduce' })
let violationCount = 0

for (const path of pages) {
  const page = await context.newPage()
  await page.goto(origin + path, { waitUntil: 'load' })
  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
    .analyze()
  for (const v of violations) {
    violationCount += v.nodes.length
    const targets = v.nodes.slice(0, 3).map((node) => node.target.join(' '))
    console.error(`${path}  ${v.id} (${v.impact})  ${v.nodes.length} elements, e.g. ${targets.join(' | ')}`)
  }
  await page.close()
}

await browser.close()
server.close()

console.log(`axe: ${pages.length} pages, ${violationCount} violating elements`)
process.exit(violationCount > 0 ? 1 : 0)
