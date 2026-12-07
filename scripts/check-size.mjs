import { readFileSync } from 'node:fs'
import { gzipSync } from 'node:zlib'
import { join } from 'node:path'

const DIST = 'dist/client'
const BUDGET_KIB = 135
const TARGET_KIB = 130

const html = readFileSync(join(DIST, 'index.html'), 'utf8')
const files = [...new Set(html.match(/\/assets\/[^"'\s)]+\.js/g) ?? [])]
if (files.length === 0) {
  console.error('No /assets/*.js referenced in dist/client/index.html. Run a build first.')
  process.exit(1)
}

let total = 0
for (const file of files) {
  const size = gzipSync(readFileSync(join(DIST, file))).length
  total += size
  console.log(`${(size / 1024).toFixed(1).padStart(7)} KiB  ${file}`)
}

const kib = total / 1024
console.log(`\nHome initial JS: ${kib.toFixed(1)} KiB gzipped across ${files.length} files`)
console.log(`Budget ${BUDGET_KIB} KiB (plan target ${TARGET_KIB} KiB)`)
if (kib > BUDGET_KIB) {
  console.error(`Over budget by ${(kib - BUDGET_KIB).toFixed(1)} KiB`)
  process.exit(1)
}
